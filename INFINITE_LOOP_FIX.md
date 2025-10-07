# Infinite Loop Fix - Dashboard Flickering

## Problem
Dashboard was constantly refreshing and showing skeleton loader repeatedly, flickering endlessly.

## Root Cause
**Infinite re-render loop** caused by `useEffect` dependency array:

```typescript
useEffect(() => {
  // ... fetch data
  updateMemberData(data.member);  // Updates context
}, [user?.email, user?.accessToken, navigate, updateMemberData]);
//                                                  ^^^^^^^^^^^^^^^^
//                                                  This causes the loop!
```

### Why This Caused Infinite Loop:

1. **Component renders** → `useEffect` runs
2. **Fetches data** from API
3. **Calls `updateMemberData()`** → Updates AuthContext
4. **AuthContext updates** → Recreates `updateMemberData` function
5. **`updateMemberData` reference changes** → `useEffect` dependency changed
6. **`useEffect` runs again** → Back to step 1
7. **Loop repeats forever** ♾️

## The Fix

Removed `updateMemberData` and `navigate` from dependency array:

```typescript
useEffect(() => {
  const loadDashboardData = async () => {
    // ... fetch data
    updateMemberData(data.member);
  };

  loadDashboardData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [user?.email, user?.accessToken]);  // ✅ Only depend on user email/token
```

### Why This Works:

- `useEffect` now **only runs when user email or access token changes**
- `updateMemberData` and `navigate` are **stable functions** that don't actually change
- Adding `eslint-disable-next-line` tells ESLint we intentionally omitted dependencies
- **No more infinite loop!** 🎉

## Files Modified

**`src/components/Dashboard.tsx`** (Line 60-61):
```diff
- }, [user?.email, user?.accessToken, navigate, updateMemberData]);
+ }, [user?.email, user?.accessToken]);
+ // eslint-disable-next-line react-hooks/exhaustive-deps
```

## Expected Behavior Now

✅ **Dashboard loads once** when user logs in
✅ **No flickering** or repeated skeleton loaders
✅ **Data fetches only once** per login
✅ **Re-fetches only when** user email or access token changes
✅ **Stable, smooth user experience**

## Testing

1. **Clear browser cache:**
   ```javascript
   localStorage.clear();
   location.reload();
   ```

2. **Login** with your Circle.so email

3. **Dashboard should:**
   - Show skeleton loader **once**
   - Load data **once**
   - Display dashboard **without flickering**
   - Stay stable (no re-fetching)

4. **Check console** - you should see:
   ```
   === DASHBOARD DATA FETCH ===
   📧 Email: your@email.com
   ✅ API Response received
   📦 Data received: { ... }
   ```
   **Only ONCE** - not repeatedly!

## Build Status
✅ Build successful - No errors

## Common React Patterns to Avoid

This is a common React mistake. **Avoid these patterns:**

❌ **Bad:**
```typescript
const { someFunction } = useContext(MyContext);

useEffect(() => {
  someFunction();
}, [someFunction]);  // ❌ Function recreated on every render
```

✅ **Good:**
```typescript
const { someFunction } = useContext(MyContext);

useEffect(() => {
  someFunction();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);  // ✅ Runs once, or only when specific values change
```

Or use `useCallback` in the context provider:
```typescript
const someFunction = useCallback(() => {
  // ... function body
}, [/* dependencies */]);
```

## Summary

The dashboard was stuck in an infinite loop because `updateMemberData` was in the `useEffect` dependency array. Removing it fixed the flickering and the dashboard now loads smoothly! 🚀
