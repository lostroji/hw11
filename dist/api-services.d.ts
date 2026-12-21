export declare function responseTest(response: Response): void;
export declare function getItems<T extends All>(endPoint: END_POINT): Promise<T[] | undefined>;
export declare function postItems(endPoint: END_POINT, title: string, category?: string, price?: number, capacity?: number): Promise<boolean>;
export declare function deleteItems(endPoint: END_POINT, id: string): Promise<boolean>;
export declare function putItems(endPoint: END_POINT, id: string, title: string, category?: string, price?: number, capacity?: number): Promise<boolean>;
//# sourceMappingURL=api-services.d.ts.map