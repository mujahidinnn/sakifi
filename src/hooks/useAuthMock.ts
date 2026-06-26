import { useState, useCallback, useMemo } from "react";
import type { User, Permission, Role } from "@/types";
import { MOCK_USERS, ROLE_PERMISSIONS } from "@/mocks/users";

const STORAGE_KEY = "sakifi_auth_state";
const OVERRIDES_KEY = "sakifi_permission_overrides";

interface AuthState {
  currentUserId: string;
  users: User[];
}

function loadState(): AuthState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AuthState;
  } catch {
    // ignore parse errors
  }
  return { currentUserId: "usr-001", users: MOCK_USERS };
}

function loadOverrides(): Record<string, Partial<Record<Permission, boolean>>> {
  try {
    const raw = localStorage.getItem(OVERRIDES_KEY);
    if (raw) return JSON.parse(raw) as Record<string, Partial<Record<Permission, boolean>>>;
  } catch {
    // ignore
  }
  // Build initial overrides from mock user data
  const initial: Record<string, Partial<Record<Permission, boolean>>> = {};
  MOCK_USERS.forEach((u) => {
    if (Object.keys(u.permissionOverrides).length > 0) {
      initial[u.id] = u.permissionOverrides;
    }
  });
  return initial;
}

function persistState(state: AuthState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function persistOverrides(overrides: Record<string, Partial<Record<Permission, boolean>>>) {
  localStorage.setItem(OVERRIDES_KEY, JSON.stringify(overrides));
}

export function useAuthMock() {
  const [state, setState] = useState<AuthState>(loadState);
  const [overrides, setOverrides] = useState<Record<string, Partial<Record<Permission, boolean>>>>(loadOverrides);

  // Compute effective permissions for any user
  const getEffectivePermissions = useCallback(
    (userId: string): Permission[] => {
      const user = state.users.find((u) => u.id === userId);
      if (!user) return [];

      const rolePerms = new Set<Permission>(ROLE_PERMISSIONS[user.role as Role] ?? []);
      const userOverrides = overrides[userId] ?? {};

      // Apply overrides
      Object.entries(userOverrides).forEach(([perm, value]) => {
        if (value === true) {
          rolePerms.add(perm as Permission);
        } else if (value === false) {
          rolePerms.delete(perm as Permission);
        }
      });

      return Array.from(rolePerms);
    },
    [state.users, overrides]
  );

  const currentUser = useMemo(
    () => state.users.find((u) => u.id === state.currentUserId) ?? state.users[0],
    [state]
  );

  const effectivePermissions = useMemo(
    () => getEffectivePermissions(state.currentUserId),
    [state.currentUserId, getEffectivePermissions]
  );

  // Check if current user has a specific permission
  const can = useCallback(
    (permission: Permission): boolean => effectivePermissions.includes(permission),
    [effectivePermissions]
  );

  // Switch active user session
  const switchUser = useCallback(
    (userId: string) => {
      const newState = { ...state, currentUserId: userId };
      setState(newState);
      persistState(newState);
    },
    [state]
  );

  // Set a permission override for a specific user (Admin only)
  const setPermissionOverride = useCallback(
    (userId: string, permission: Permission, value: boolean | null) => {
      setOverrides((prev) => {
        const userOverrides = { ...(prev[userId] ?? {}) };
        if (value === null) {
          delete userOverrides[permission];
        } else {
          userOverrides[permission] = value;
        }
        const next = { ...prev, [userId]: userOverrides };
        persistOverrides(next);
        return next;
      });
    },
    []
  );

  // Clear all overrides for a user (reset to role defaults)
  const resetUserOverrides = useCallback(
    (userId: string) => {
      setOverrides((prev) => {
        const next = { ...prev };
        delete next[userId];
        persistOverrides(next);
        return next;
      });
    },
    []
  );

  // Get effective permissions for any specific user (for admin UI)
  const getUserPermissions = useCallback(
    (userId: string) => getEffectivePermissions(userId),
    [getEffectivePermissions]
  );

  // Get override status for a specific user+permission
  const getOverrideStatus = useCallback(
    (userId: string, permission: Permission): boolean | null => {
      const userOverrides = overrides[userId];
      if (!userOverrides || !(permission in userOverrides)) return null;
      return userOverrides[permission] ?? null;
    },
    [overrides]
  );

  // Get all users with their computed permissions
  const allUsersWithPermissions = useMemo(
    () =>
      state.users.map((user) => ({
        ...user,
        effectivePermissions: getEffectivePermissions(user.id),
        overrides: overrides[user.id] ?? {},
      })),
    [state.users, getEffectivePermissions, overrides]
  );

  return {
    currentUser,
    allUsers: state.users,
    allUsersWithPermissions,
    effectivePermissions,
    can,
    switchUser,
    setPermissionOverride,
    resetUserOverrides,
    getUserPermissions,
    getOverrideStatus,
  };
}

export type AuthMock = ReturnType<typeof useAuthMock>;
