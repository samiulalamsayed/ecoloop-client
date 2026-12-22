"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Check,
    CheckCircle2,
    MapPin,
    Package,
    CalendarDays,
    ClipboardList,
    Trash2,
    Plus,
    LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";

import { apiRequest } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

interface WasteCategory {
    _id: string;
    name: string;
    description: string;
    image: string;
    pricePerKg: number;
    isActive: boolean;
}

interface ServiceArea {
    _id: string;
    name: string;
    city: string;
    description: string;
    isActive: boolean;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

interface RequestItem {
    category: string;
    estimatedWeight: string;
    description: string;
}

interface FormData {
    items: RequestItem[];
    pickupAddress: string;
    contactPhone: string;
    city: string;
    preferredPickupDate: string;
    preferredTimeSlot: string;
    additionalInstructions: string;
}

const steps = [
    {
        title: "Waste Details",
        description: "Select waste categories and quantities",
        icon: Package,
    },
    {
        title: "Pickup Location",
        description: "Provide your pickup address",
        icon: MapPin,
    },
    {
        title: "Schedule Pickup",
        description: "Choose your preferred date and time",
        icon: CalendarDays,
    },
    {
        title: "Review Request",
        description: "Confirm your collection request",
        icon: ClipboardList,
    },
];

const timeSlots = [
    { value: "MORNING", label: "Morning", time: "8:00 AM – 12:00 PM" },
    { value: "AFTERNOON", label: "Afternoon", time: "12:00 PM – 4:00 PM" },
    { value: "EVENING", label: "Evening", time: "4:00 PM – 8:00 PM" },
];

const initialFormData: FormData = {
    items: [
        {
            category: "",
            estimatedWeight: "",
            description: "",
        },
    ],
    pickupAddress: "",
    contactPhone: "",
    city: "",
    preferredPickupDate: "",
    preferredTimeSlot: "",
    additionalInstructions: "",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function RequestPickupPage() {
    // Authentication session
    const { data: session, isPending: sessionPending } =
        authClient.useSession();

    // Form states
    const [categories, setCategories] = useState<WasteCategory[]>([]);
    const [serviceAreas, setServiceAreas] = useState<ServiceArea[]>([]);

    const [currentStep, setCurrentStep] = useState<number>(0);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState<FormData>(initialFormData);

    // Profile phone number state
    const [profilePhoneExists, setProfilePhoneExists] = useState(false);

    // Load phone number from Better Auth user profile
    useEffect(() => {
        if (sessionPending || !session?.user) return;

        const phoneNumber = session.user.phoneNumber || "";

        if (phoneNumber.trim()) {
            setProfilePhoneExists(true);

            setFormData((previous) => ({
                ...previous,
                contactPhone: phoneNumber,
            }));
        } else {
            setProfilePhoneExists(false);
        }
    }, [session, sessionPending]);

    // Load categories and service areas
    useEffect(() => {
        async function loadFormData() {
            try {
                const [categoryResponse, areaResponse] = await Promise.all([
                    fetch(`${API_URL}/api/waste-categories`, {
                        cache: "no-store",
                    }),
                    fetch(`${API_URL}/api/service-areas`, {
                        cache: "no-store",
                    }),
                ]);

                if (!categoryResponse.ok || !areaResponse.ok) {
                    throw new Error("Failed to load pickup information.");
                }

                const categoryResult =
                    (await categoryResponse.json()) as ApiResponse<WasteCategory[]>;

                const areaResult =
                    (await areaResponse.json()) as ApiResponse<ServiceArea[]>;

                setCategories(
                    categoryResult.data.filter((item) => item.isActive)
                );

                setServiceAreas(
                    areaResult.data.filter((item) => item.isActive)
                );
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Unable to load form information."
                );
            } finally {
                setLoading(false);
            }
        }

        loadFormData();
    }, []);

    // Calculate estimated fee
    const estimatedFee = useMemo(() => {
        return formData.items.reduce((total, item) => {
            const category = categories.find(
                (category) => category._id === item.category
            );

            const weight = Number(item.estimatedWeight) || 0;

            return total + weight * (category?.pricePerKg || 0);
        }, 0);
    }, [formData.items, categories]);

    const totalWeight = useMemo(() => {
        return formData.items.reduce(
            (total, item) => total + (Number(item.estimatedWeight) || 0),
            0
        );
    }, [formData.items]);

    function updateField<K extends keyof FormData>(
        field: K,
        value: FormData[K]
    ) {
        setFormData((previous) => ({
            ...previous,
            [field]: value,
        }));
    }

    function updateItem(
        index: number,
        field: keyof RequestItem,
        value: string
    ) {
        setFormData((previous) => ({
            ...previous,
            items: previous.items.map((item, itemIndex) =>
                itemIndex === index
                    ? { ...item, [field]: value }
                    : item
            ),
        }));
    }

    function addItem() {
        setFormData((previous) => ({
            ...previous,
            items: [
                ...previous.items,
                {
                    category: "",
                    estimatedWeight: "",
                    description: "",
                },
            ],
        }));
    }

    function removeItem(index: number) {
        if (formData.items.length === 1) {
            toast.error("At least one waste category is required.");
            return;
        }

        setFormData((previous) => ({
            ...previous,
            items: previous.items.filter(
                (_, itemIndex) => itemIndex !== index
            ),
        }));
    }

    function validateStep() {
        // Step 1: Waste Categories
        if (currentStep === 0) {
            if (formData.items.length === 0) {
                toast.error("Please select at least one waste category.");
                return false;
            }

            for (const item of formData.items) {
                if (!item.category) {
                    toast.error("Please select a waste category.");
                    return false;
                }

                if (
                    !item.estimatedWeight ||
                    !Number.isFinite(Number(item.estimatedWeight)) ||
                    Number(item.estimatedWeight) <= 0
                ) {
                    toast.error("Enter a valid estimated waste weight.");
                    return false;
                }
            }

            const selectedCategories = formData.items.map(
                (item) => item.category
            );

            if (new Set(selectedCategories).size !== selectedCategories.length) {
                toast.error("Duplicate waste categories are not allowed.");
                return false;
            }
        }

        // Step 2: Pickup Location
        if (currentStep === 1) {
            if (!formData.city) {
                toast.error("Please select your service area.");
                return false;
            }

            if (!formData.pickupAddress.trim()) {
                toast.error("Please enter your complete pickup address.");
                return false;
            }

            if (!profilePhoneExists) {
                const phone = formData.contactPhone.trim();

                if (!/^01[3-9]\d{8}$/.test(phone)) {
                    toast.error("Please enter a valid Bangladeshi phone number.");
                    return false;
                }
            }
        }

        // Step 3: Schedule
        if (currentStep === 2) {
            if (
                !formData.preferredPickupDate ||
                !formData.preferredTimeSlot
            ) {
                toast.error("Please select your preferred pickup date and time.");
                return false;
            }

            const selectedDate = new Date(
                `${formData.preferredPickupDate}T00:00:00`
            );

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                toast.error("Please select today or a future date.");
                return false;
            }
        }

        return true;
    }

    function handleNext() {
        if (!validateStep()) return;

        setCurrentStep((previous) => Math.min(previous + 1, steps.length - 1));

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }

    function handleBack() {
        setCurrentStep((previous) => Math.max(previous - 1, 0));
    }

    async function handleSubmit() {
        if (!validateStep()) return;

        setSubmitting(true);

        try {
            const contactPhone = formData.contactPhone.trim();

            // Save phone number to Better Auth profile if missing
            if (!profilePhoneExists) {
                const result = await authClient.updateUser({
                    phoneNumber: contactPhone,
                });

                if (result.error) {
                    throw new Error(
                        result.error.message || "Failed to update phone number."
                    );
                }

                setProfilePhoneExists(true);
            }

            const payload = {
                items: formData.items.map((item) => ({
                    category: item.category,
                    estimatedWeight: Number(item.estimatedWeight),
                    description: item.description.trim(),
                })),

                pickupAddress: formData.pickupAddress.trim(),
                contactPhone,

                city: formData.city,
                preferredPickupDate: formData.preferredPickupDate,
                preferredTimeSlot: formData.preferredTimeSlot,
                additionalInstructions: formData.additionalInstructions.trim(),
            };

            const response = await apiRequest<{
                success: boolean;
                message: string;
                data: { _id: string };
            }>("/api/waste-requests", {
                method: "POST",
                body: JSON.stringify(payload),
            });

            toast.success(
                response.message || "Pickup request submitted successfully!"
            );

            window.location.href = `/dashboard/requests/${response.data._id}`;

        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to submit pickup request."
            );
        } finally {
            setSubmitting(false);
        }
    }

    const today = new Date();
    const minDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
    ].join("-");

    if (loading || sessionPending) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[#f5faf5]">
                <div className="text-center">
                    <LoaderCircle className="mx-auto animate-spin text-green-600" size={35} />
                    <p className="mt-3 text-sm text-gray-500">
                        Preparing your pickup form...
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#f5faf5] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl space-y-7">

                {/* Header */}
                <div>
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-green-600"
                    >
                        <ArrowLeft size={16} />
                        Back to Dashboard
                    </Link>

                    <div className="mt-5">
                        <p className="text-sm font-semibold text-green-600">
                            EcoLoop Collection Service
                        </p>

                        <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                            Request Waste Pickup
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Schedule a convenient collection and contribute to a cleaner environment.
                        </p>
                    </div>
                </div>

                {/* Step Indicator */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="grid grid-cols-4 gap-2">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const active = index === currentStep;
                            const completed = index < currentStep;

                            return (
                                <div key={step.title} className="relative">
                                    <div
                                        className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl transition ${active || completed
                                            ? "bg-green-600 text-white"
                                            : "bg-gray-100 text-gray-400"
                                            }`}
                                    >
                                        {completed ? (
                                            <Check size={19} />
                                        ) : (
                                            <Icon size={19} />
                                        )}
                                    </div>

                                    <p
                                        className={`mt-2 text-center text-[10px] font-semibold sm:text-xs ${active
                                            ? "text-green-700"
                                            : "text-gray-500"
                                            }`}
                                    >
                                        {step.title}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-gray-100">
                        <div
                            className="h-full rounded-full bg-green-600 transition-all duration-300"
                            style={{
                                width: `${((currentStep + 1) / steps.length) * 100}%`,
                            }}
                        />
                    </div>

                    <p className="mt-3 text-center text-xs text-gray-400">
                        Step {currentStep + 1} of {steps.length}
                    </p>
                </section>

                {/* Form Content */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8">

                    {/* Step 1: Waste Details */}
                    {currentStep === 0 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Select Waste Categories
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Select the waste types you want us to collect and provide their estimated weight.
                                </p>
                            </div>

                            {categories.length === 0 && (
                                <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-700">
                                    No active waste categories are currently available.
                                </div>
                            )}

                            {formData.items.map((item, index) => {
                                const selectedCategory = categories.find(
                                    (category) => category._id === item.category
                                );

                                return (
                                    <div
                                        key={index}
                                        className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 sm:p-5"
                                    >
                                        <div className="mb-4 flex items-center justify-between">
                                            <h3 className="text-sm font-bold text-gray-800">
                                                Waste Item {index + 1}
                                            </h3>

                                            <button
                                                type="button"
                                                onClick={() => removeItem(index)}
                                                className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700"
                                            >
                                                <Trash2 size={15} />
                                                Remove
                                            </button>
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Waste Category *
                                                </label>

                                                <select
                                                    value={item.category}
                                                    onChange={(event) =>
                                                        updateItem(
                                                            index,
                                                            "category",
                                                            event.target.value
                                                        )
                                                    }
                                                    className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                                >
                                                    <option value="">
                                                        Select waste category
                                                    </option>

                                                    {categories.map((category) => (
                                                        <option
                                                            key={category._id}
                                                            value={category._id}
                                                            disabled={formData.items.some(
                                                                (otherItem, otherIndex) =>
                                                                    otherIndex !== index &&
                                                                    otherItem.category === category._id
                                                            )}
                                                        >
                                                            {category.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {selectedCategory && (
                                                <div className="flex gap-3 rounded-xl bg-white p-3">
                                                    <img
                                                        src={selectedCategory.image}
                                                        alt={selectedCategory.name}
                                                        className="h-16 w-16 rounded-lg object-cover"
                                                    />

                                                    <div>
                                                        <p className="text-sm font-bold text-gray-800">
                                                            {selectedCategory.name}
                                                        </p>

                                                        <p className="mt-1 text-xs text-gray-500">
                                                            {selectedCategory.description}
                                                        </p>

                                                        <p className="mt-1 text-xs font-semibold text-green-700">
                                                            ৳{selectedCategory.pricePerKg} / kg
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Estimated Weight (KG) *
                                                </label>

                                                <input
                                                    type="number"
                                                    min="0.1"
                                                    step="0.1"
                                                    value={item.estimatedWeight}
                                                    onChange={(event) =>
                                                        updateItem(
                                                            index,
                                                            "estimatedWeight",
                                                            event.target.value
                                                        )
                                                    }
                                                    placeholder="Example: 5"
                                                    className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                                    Description
                                                    <span className="ml-1 font-normal text-gray-400">
                                                        (Optional)
                                                    </span>
                                                </label>

                                                <textarea
                                                    rows={2}
                                                    value={item.description}
                                                    onChange={(event) =>
                                                        updateItem(
                                                            index,
                                                            "description",
                                                            event.target.value
                                                        )
                                                    }
                                                    placeholder="Describe the waste..."
                                                    className="w-full resize-none rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            <button
                                type="button"
                                onClick={addItem}
                                className="inline-flex h-11 items-center gap-2 rounded-xl border border-green-200 px-4 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                            >
                                <Plus size={17} />
                                Add Another Category
                            </button>

                            <div className="rounded-xl bg-green-50 p-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-green-800">
                                        Total Estimated Weight
                                    </span>

                                    <span className="font-bold text-green-800">
                                        {totalWeight} KG
                                    </span>
                                </div>

                                <div className="mt-3 flex items-center justify-between border-t border-green-100 pt-3">
                                    <span className="text-sm font-semibold text-green-800">
                                        Estimated Fee
                                    </span>

                                    <span className="text-xl font-bold text-green-700">
                                        ৳{estimatedFee.toLocaleString()}
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-green-700">
                                    Final charges may vary based on actual collected weight.
                                </p>
                            </div>
                        </div>
                    )}


                    {/* Step 2: Pickup Location */}
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            {/* Section Heading */}
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Pickup Location
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Tell us where your waste should be collected.
                                </p>
                            </div>

                            {/* Service Area */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Service Area / City *
                                </label>

                                <select
                                    value={formData.city}
                                    onChange={(event) =>
                                        updateField("city", event.target.value)
                                    }
                                    required
                                    className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                >
                                    <option value="">
                                        Select your service area
                                    </option>

                                    {serviceAreas.map((area) => (
                                        <option key={area._id} value={area.name}>
                                            {area.name} — {area.city}
                                        </option>
                                    ))}
                                </select>

                                {serviceAreas.length === 0 && (
                                    <p className="mt-2 text-xs text-red-500">
                                        No active service areas are currently available.
                                    </p>
                                )}
                            </div>

                            {/* Pickup Address */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Complete Pickup Address *
                                </label>

                                <textarea
                                    rows={4}
                                    value={formData.pickupAddress}
                                    onChange={(event) =>
                                        updateField(
                                            "pickupAddress",
                                            event.target.value
                                        )
                                    }
                                    placeholder="House number, road, area, landmark..."
                                    required
                                    className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                />

                                <p className="mt-2 text-xs text-gray-400">
                                    Provide a detailed address so our operator can find your location.
                                </p>
                            </div>

                            {/* Service Area Information */}
                            <div className="rounded-xl bg-blue-50 p-4">
                                <div className="flex gap-3">
                                    <MapPin
                                        className="shrink-0 text-blue-600"
                                        size={20}
                                    />

                                    <p className="text-sm leading-6 text-blue-700">
                                        Please ensure that your selected location is within an active EcoLoop service area.
                                    </p>
                                </div>
                            </div>

                            {/* Contact Phone Number - Only if profile phone is missing */}
                            {!profilePhoneExists && (
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Contact Phone Number *
                                    </label>

                                    <input
                                        type="tel"
                                        value={formData.contactPhone}
                                        onChange={(event) =>
                                            updateField(
                                                "contactPhone",
                                                event.target.value
                                            )
                                        }
                                        placeholder="Example: 01XXXXXXXXX"
                                        required
                                        maxLength={11}
                                        className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                    />

                                    <p className="mt-2 text-xs text-gray-400">
                                        This number will also be saved to your EcoLoop profile.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Step 3: Schedule */}
                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Schedule Your Pickup
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Choose a convenient date and preferred time slot.
                                </p>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Preferred Pickup Date *
                                </label>

                                <input
                                    type="date"
                                    min={minDate}
                                    value={formData.preferredPickupDate}
                                    onChange={(event) =>
                                        updateField(
                                            "preferredPickupDate",
                                            event.target.value
                                        )
                                    }
                                    className="h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                />
                            </div>

                            <div>
                                <label className="mb-3 block text-sm font-semibold text-gray-700">
                                    Preferred Time Slot *
                                </label>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    {timeSlots.map((slot) => {
                                        const selected =
                                            formData.preferredTimeSlot === slot.value;

                                        return (
                                            <button
                                                key={slot.value}
                                                type="button"
                                                onClick={() =>
                                                    updateField(
                                                        "preferredTimeSlot",
                                                        slot.value
                                                    )
                                                }
                                                className={`rounded-xl border p-4 text-left transition ${selected
                                                    ? "border-green-500 bg-green-50 ring-2 ring-green-100"
                                                    : "border-gray-200 hover:border-green-300"
                                                    }`}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span
                                                        className={`text-sm font-bold ${selected
                                                            ? "text-green-700"
                                                            : "text-gray-800"
                                                            }`}
                                                    >
                                                        {slot.label}
                                                    </span>

                                                    {selected && (
                                                        <CheckCircle2
                                                            size={18}
                                                            className="text-green-600"
                                                        />
                                                    )}
                                                </div>

                                                <p className="mt-2 text-xs text-gray-500">
                                                    {slot.time}
                                                </p>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Additional Instructions
                                    <span className="ml-1 font-normal text-gray-400">
                                        (Optional)
                                    </span>
                                </label>

                                <textarea
                                    rows={4}
                                    value={formData.additionalInstructions}
                                    onChange={(event) =>
                                        updateField(
                                            "additionalInstructions",
                                            event.target.value
                                        )
                                    }
                                    placeholder="Any special instructions for the collection operator..."
                                    className="w-full resize-none rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                />
                            </div>
                        </div>
                    )}

                    {/* Step 4: Review */}
                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Review Your Request
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Review the information before submitting your collection request.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <div className="rounded-xl border border-gray-100 p-4">
                                    <div className="mb-4 flex items-center justify-between">
                                        <h3 className="font-bold text-gray-800">
                                            Waste Information
                                        </h3>

                                        <button
                                            type="button"
                                            onClick={() => setCurrentStep(0)}
                                            className="text-xs font-semibold text-green-600 hover:text-green-700"
                                        >
                                            Edit
                                        </button>
                                    </div>

                                    {formData.items.map((item, index) => {
                                        const category = categories.find(
                                            (category) =>
                                                category._id === item.category
                                        );

                                        return (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between border-b border-gray-100 py-3 last:border-0"
                                            >
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">
                                                        {category?.name}
                                                    </p>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {item.estimatedWeight} KG
                                                    </p>
                                                </div>

                                                <p className="text-sm font-bold text-gray-800">
                                                    ৳{(
                                                        Number(item.estimatedWeight) *
                                                        (category?.pricePerKg || 0)
                                                    ).toLocaleString()}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="rounded-xl border border-gray-100 p-4">
                                    <div className="mb-4 flex items-center justify-between">
                                        <h3 className="font-bold text-gray-800">
                                            Pickup Location
                                        </h3>

                                        <button
                                            type="button"
                                            onClick={() => setCurrentStep(1)}
                                            className="text-xs font-semibold text-green-600 hover:text-green-700"
                                        >
                                            Edit
                                        </button>
                                    </div>

                                    <p className="text-sm font-semibold text-gray-800">
                                        {formData.city}
                                    </p>

                                    <p className="mt-2 text-sm text-gray-500">
                                        {formData.pickupAddress}
                                    </p>

                                    <p className="mt-3 text-sm text-gray-600">
                                        Contact Phone: {formData.contactPhone}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-gray-100 p-4">
                                    <div className="mb-4 flex items-center justify-between">
                                        <h3 className="font-bold text-gray-800">
                                            Pickup Schedule
                                        </h3>

                                        <button
                                            type="button"
                                            onClick={() => setCurrentStep(2)}
                                            className="text-xs font-semibold text-green-600 hover:text-green-700"
                                        >
                                            Edit
                                        </button>
                                    </div>

                                    <p className="text-sm font-semibold text-gray-800">
                                        {new Date(
                                            `${formData.preferredPickupDate}T00:00:00`
                                        ).toLocaleDateString("en-GB", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                        })}
                                    </p>

                                    <p className="mt-2 text-sm text-gray-500">
                                        {
                                            timeSlots.find(
                                                (slot) =>
                                                    slot.value ===
                                                    formData.preferredTimeSlot
                                            )?.label
                                        }
                                    </p>

                                    {formData.additionalInstructions && (
                                        <p className="mt-3 border-t border-gray-100 pt-3 text-sm text-gray-500">
                                            {formData.additionalInstructions}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="rounded-xl bg-green-50 p-5">
                                <div className="flex justify-between text-sm text-green-800">
                                    <span>Total Estimated Weight</span>
                                    <span className="font-bold">
                                        {totalWeight} KG
                                    </span>
                                </div>

                                <div className="mt-3 flex justify-between border-t border-green-100 pt-3">
                                    <span className="font-semibold text-green-800">
                                        Estimated Collection Fee
                                    </span>

                                    <span className="text-xl font-bold text-green-700">
                                        ৳{estimatedFee.toLocaleString()}
                                    </span>
                                </div>

                                <p className="mt-3 text-xs leading-5 text-green-700">
                                    This is an estimated fee. The final amount will be determined based on the actual collected weight.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <button
                            type="button"
                            onClick={handleBack}
                            disabled={currentStep === 0 || submitting}
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:invisible"
                        >
                            <ArrowLeft size={17} />
                            Previous
                        </button>

                        {currentStep < steps.length - 1 ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white transition hover:bg-green-700"
                            >
                                Continue
                                <ArrowRight size={17} />
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={submitting}
                                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting ? (
                                    <>
                                        <LoaderCircle
                                            size={18}
                                            className="animate-spin"
                                        />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        Submit Request
                                        <CheckCircle2 size={18} />
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}