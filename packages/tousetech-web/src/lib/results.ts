export type Result = { client: string; number: string; label: string };

// The home page hides its Results section while this list is empty.
// Add real client numbers only, with the client's permission, e.g.
// { client: 'Business name', number: '00', label: 'booked consults in 30 days' }
export const results: Result[] = [];
