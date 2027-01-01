export interface ApiResponse<TData> {
  status: number;
  code: string;
  message: string;
  data: TData;
}
