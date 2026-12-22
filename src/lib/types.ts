export interface WasteRequestItem {
    category: string;
    categoryName: string;
    estimatedWeight: number;
    actualWeight?: number;
    pricePerKg: number;
    description?: string;
}

export interface WasteRequest {
    _id: string;
    requestNumber: string;
    customer: string;
    items: WasteRequestItem[];
    pickupAddress: string;
    city: string;
    preferredPickupDate: string;
    preferredTimeSlot: string;
    estimatedFee: number;
    finalFee?: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
    updatedAt: string;
}

export interface WasteRequestResponse {
    success: boolean;
    message: string;
    data: WasteRequest[];
}