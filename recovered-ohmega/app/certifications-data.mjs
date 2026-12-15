export const certificates = [
          {title:"AI Foundations: How Artificial Intelligence Works",issuer:"IBM · Coursera",sortDate:"2026-11-19",date:"19 Nov 2026",frDate:"19 nov. 2026",kind:"course",verify:"https://coursera.org/verify/EVF66W43MKQA",pdf:"/certificates/IBM_AI_Foundations_2026.pdf"},
          {title:"Explore Electrical Engineering Job Simulation",issuer:"GE Aerospace · Forage",sortDate:"2026-06-10",date:"10 Jun 2026",frDate:"10 juin 2026",kind:"simulation",pdf:"/certificates/GE_Aerospace_Forage_2026.pdf"},
          {title:"Engineering for New Energy Job Simulation",issuer:"APA Group · Forage",sortDate:"2026-06-11",date:"11 Jun 2026",frDate:"11 juin 2026",kind:"simulation",pdf:"/certificates/APA_Group_Forage_2026.pdf"},
          {title:"EF SET English Certificate · C2 Proficient (71/100)",issuer:"EF SET",sortDate:"2026-03-29",date:"29 Mar 2026",frDate:"29 mars 2026",kind:"language",verify:"https://cert.efset.org/gkZ4r8",pdf:"/certificates/EF_SET_C2_2026.pdf"},
          {title:"Python Programming",issuer:"GoMyCode",sortDate:"2024-02",date:"Feb 2024",frDate:"févr. 2024",kind:"course",pdf:"/certificates/GoMyCode_Python_2024.pdf"},
          {title:"Sensors and Sensor Circuit Design",issuer:"University of Colorado Boulder · Coursera",sortDate:"2026-11-19",date:"19 Nov 2026",frDate:"19 nov. 2026",kind:"course",pdf:"/certificates/Colorado_Boulder_Sensors_Circuit_Design_2026.pdf",verify:"https://coursera.org/verify/C1MTKZR9DOY3"},
        ];
export const newestFirst = (items = certificates) => [...items].sort((a,b)=>b.sortDate.localeCompare(a.sortDate));
