// Placeholder data for the "Neighborhood Chefs" step. In production this
// should come from chef-service (matched to the diet/parameters chosen in
// the earlier wizard steps) rather than being hard-coded here.
export interface WizardChef {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  bio: string;
  certified: boolean;
}

export const MOCK_CHEFS: WizardChef[] = [
  {
    id: "chef-maria",
    name: "Chef Maria",
    specialty: "Mediterranean Specialist",
    rating: 4.9,
    bio: "Known for farm-to-table salads and authentic Greek flavors. 12+ years of home-kitchen experience.",
    certified: true,
  },
  {
    id: "chef-rajesh",
    name: "Chef Rajesh",
    specialty: "South Indian Specialist",
    rating: 4.8,
    bio: "Expert in traditional spices and slow-cooked classics, from dosas to authentic sambar.",
    certified: true,
  },
  {
    id: "chef-lin",
    name: "Chef Lin",
    specialty: "Pan-Asian Specialist",
    rating: 4.7,
    bio: "Balances bold wok flavors with lighter, veg-forward plates for everyday eating.",
    certified: true,
  },
];
