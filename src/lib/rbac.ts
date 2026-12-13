export type UserRole =
  | 'super_admin'
  | 'admin'
  | 'field_executive'
  | 'shopkeeper'
  | 'customer'
  | 'delivery_partner';

export type ExecutivePermissionKey =
  | 'can_view_shop'
  | 'can_edit_shop'
  | 'can_add_products'
  | 'can_edit_products'
  | 'can_upload_images'
  | 'can_update_prices'
  | 'can_update_stock'
  | 'can_import_catalogue'
  | 'can_view_orders'
  | 'can_manage_orders';

export interface ExecutiveAssignment {
  assignmentId: string;
  executiveId: string;
  shopId: string;
  isActive: boolean;
  permissions: Record<ExecutivePermissionKey, boolean>;
}

/**
 * Server-side authorization check for Field Executive actions on a shop.
 * Never rely on frontend button hiding alone.
 */
export function authorizeExecutiveAction(
  assignment: ExecutiveAssignment | undefined,
  requiredPermission: ExecutivePermissionKey
): { allowed: boolean; reason?: string } {
  if (!assignment) {
    return { allowed: false, reason: 'Executive is not assigned to this shop.' };
  }
  if (!assignment.isActive) {
    return { allowed: false, reason: 'Shop assignment is inactive or suspended.' };
  }
  if (!assignment.permissions[requiredPermission]) {
    return {
      allowed: false,
      reason: `Missing required permission: ${requiredPermission}`,
    };
  }
  return { allowed: true };
}

export function hasRole(userRoles: UserRole[], allowedRoles: UserRole[]): boolean {
  return userRoles.some((r) => allowedRoles.includes(r));
}
