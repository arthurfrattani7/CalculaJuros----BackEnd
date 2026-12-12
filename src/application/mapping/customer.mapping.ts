import { CustomerModel } from "data/entity/customerModel";
import { CustomerListItemDto } from "presentation/response/models/customer/customerListItem.dto";

export function mapCustomerToListItemDto(
  entity: CustomerModel,
): CustomerListItemDto {
  return {
    id: entity.id,
    name: entity.name,
    email: entity.email,
    phone: entity.phone,
    isActive: entity.isActive,
    userId: entity.userId,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  };
}
