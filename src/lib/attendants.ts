export type Attendant = {
  id: string;
  name: string;
  specialization: string;
  yearsExperience: number;
  location: string;
  hourlyRate: string;
  bio: string;
  specializations: string[];
  available: boolean;
};

export const ATTENDANTS: Attendant[] = [
  {
    id: "1",
    name: "Priya Sharma",
    specialization: "Elderly care & post-hospital",
    yearsExperience: 8,
    location: "Mumbai, Maharashtra",
    hourlyRate: "₹ 450",
    bio: "Certified caregiver with 8+ years supporting families through post-hospital recovery and long-term elderly care. Focus on dignity, comfort, and clear communication with families.",
    specializations: [
      "Elderly care",
      "Post-hospital recovery",
      "Medication management",
      "Mobility support",
    ],
    available: true,
  },
  {
    id: "2",
    name: "Anil Kumar",
    specialization: "Rehabilitation & mobility support",
    yearsExperience: 5,
    location: "Delhi, NCR",
    hourlyRate: "₹ 400",
    bio: "Experienced in rehabilitation care and assisting with daily activities. Trained in safe transfer techniques and exercise support for recovery.",
    specializations: [
      "Rehabilitation",
      "Mobility support",
      "Physical therapy support",
      "Daily living assistance",
    ],
    available: true,
  },
  {
    id: "3",
    name: "Meera Patel",
    specialization: "Dementia & memory care",
    yearsExperience: 12,
    location: "Bangalore, Karnataka",
    hourlyRate: "₹ 550",
    bio: "Specialist in dementia and memory care with over a decade of experience. Passionate about person-centered care and supporting both patients and families.",
    specializations: [
      "Dementia care",
      "Memory care",
      "Behavioral support",
      "Family guidance",
    ],
    available: false,
  },
];

export function getAttendantById(id: string): Attendant | undefined {
  return ATTENDANTS.find((a) => a.id === id);
}
