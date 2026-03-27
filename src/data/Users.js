/* ============================================================
   MOCK DATA — SchoolCoreOS
   ============================================================ */


/* ===============================
   IMPORT LOGO ASSETS
   =============================== */
import one from "../assets/one.png";
import second from "../assets/second.png";
import third from "../assets/third.png";
import four from "../assets/four.png";
import five from "../assets/five.png";
import last from "../assets/last.png";


/* ===============================
   MOCK INSTITUTES DATA
   =============================== */
/*
  Base institute list (reused across users)
*/
const MOCK_INSTITUTES = [
  {
    id: 1,
    name: "North Park Academy",
    location: "Mumbai, Maharashtra",
    type: "School",
    logo: one,
  },
  {
    id: 2,
    name: "Earlyteh College",
    location: "Pune, Maharashtra",
    type: "College",
    logo: second,
  },
  {
    id: 3,
    name: "Renaissance Academy",
    location: "Bangalore, Karnataka",
    type: "Training",
    logo: third,
  },
  {
    id: 4,
    name: "Pune University",
    location: "Pune, Maharashtra",
    type: "University",
    logo: four,
  },
  {
    id: 5,
    name: "Mount Carmel School",
    location: "Nagpur, Maharashtra",
    type: "School",
    logo: five,
  },
  {
    id: 6,
    name: "Samhita Academy",
    location: "Chandigarh, Punjab",
    type: "College",
    logo: last,
  },
];


/* ===============================
   TEST USERS
   =============================== */
/*
  Test scenarios:

  a → No institutes
      → Show "Not associated with any institute"

  b → 1 institute, 1 role
      → Directly go to Dashboard

  c → 1 institute, multiple roles
      → Role Selection → Dashboard

  d → Multiple institutes + roles
      → Institute Selection (search ON)
      → Role Selection → Dashboard

  e → Multiple institutes, 1 role each
      → Institute Selection (search OFF)
      → Dashboard

  Any other credentials:
      → "Incorrect credentials"
*/


export const USERS = [
  {
    email: "a@gmail.com",
    password: "123",
    name: "Yash Jogekar",
    institutes: [],
  },
  {
    email: "b@gmail.com",
    password: "123",
    name: "Ayush Lolusare",
    institutes: [
      { ...MOCK_INSTITUTES[0], roles: ["Admin"] },
    ],
  },
  {
    email: "c@gmail.com",
    password: "123",
    name: "Pratik Patil",
    institutes: [
      { ...MOCK_INSTITUTES[0], roles: ["Admin", "Teacher"] },
    ],
  },
  {
    email: "d@gmail.com",
    password: "123",
    name: "Divyanshu Thakare",
    institutes: [
      { ...MOCK_INSTITUTES[0], roles: ["Admin", "Teacher", "Student"] },
      { ...MOCK_INSTITUTES[1], roles: ["Teacher"] },
      { ...MOCK_INSTITUTES[2], roles: ["Student"] },
      { ...MOCK_INSTITUTES[3], roles: ["Admin", "Teacher", "Student"] },
      { ...MOCK_INSTITUTES[4], roles: ["Teacher"] },
      { ...MOCK_INSTITUTES[5], roles: ["Student"] },
    ],
  },
  {
    email: "e@gmail.com",
    password: "123",
    name: "Sneha Rathi",
    institutes: [
      { ...MOCK_INSTITUTES[0], roles: ["Teacher"] },
      { ...MOCK_INSTITUTES[1], roles: ["Teacher"] },
    ],
  },
];


/* ===============================
   AUTHENTICATION FUNCTION
   =============================== */

export function authenticate(email, password) {
  return (
    USERS.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    ) ?? null
  );
}