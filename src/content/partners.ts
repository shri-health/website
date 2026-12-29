/**
 * Partner hospitals shown in the logo rows.
 *
 * TODO(client): these are DEMO placeholders with made-up names and simple
 * marks, not real hospitals. Replace them with your actual partner hospitals
 * (and their approved logos) before launch.
 */
export type Partner = { name: string; place: string; mark: "cross" | "heart" | "leaf" | "ring" | "shield" | "drop" };

export const partnerRows: Partner[][] = [
  [
    { name: "Aarohan Hospital", place: "Multispeciality", mark: "cross" },
    { name: "Sukhda Heart Institute", place: "Cardiac care", mark: "heart" },
    { name: "Prana Medical Centre", place: "Multispeciality", mark: "leaf" },
    { name: "Nirmal Care", place: "Hospital & research", mark: "ring" },
    { name: "Vriksh Health City", place: "Super speciality", mark: "shield" },
    { name: "Amrut Diagnostics", place: "Laboratories", mark: "drop" },
  ],
  [
    { name: "Shubham Women & Child", place: "Maternity", mark: "heart" },
    { name: "Ojas Orthopaedic", place: "Bone & joint", mark: "shield" },
    { name: "Saral Eye Hospital", place: "Ophthalmology", mark: "ring" },
    { name: "Tejas Neuro Sciences", place: "Neurology", mark: "leaf" },
    { name: "Kaveri Lung Centre", place: "Respiratory", mark: "drop" },
    { name: "Dhruv General Hospital", place: "Multispeciality", mark: "cross" },
  ],
];
