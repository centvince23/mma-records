// app/fighters.ts
export type Fighter = {
  slug: string;
  name: string;
  record: string;
  weightClass?: string;
  country?: string;
  style?: string;
  camp?: string;
};

export const fighters: Fighter[] = [
  {
    slug: "conor-mcgregor",
    name: "Conor McGregor",
    record: "22-6",
    weightClass: "Lightweight",
    country: "Ireland",
    style: "Striker",
    camp: "SBG Ireland",
  },
  {
    slug: "khabib-nurmagomedov",
    name: "Khabib Nurmagomedov",
    record: "29-0",
    weightClass: "Lightweight",
    country: "Russia",
    style: "Sambo/Wrestler",
    camp: "American Kickboxing Academy",
  },
  {
    slug: "jon-jones",
    name: "Jon Jones",
    record: "27-1",
    weightClass: "Heavyweight",
    country: "USA",
    style: "All-rounder",
    camp: "Jackson Wink",
  },
  {
    slug: "anderson-silva",
    name: "Anderson Silva",
    record: "34-11",
    weightClass: "Middleweight",
    country: "Brazil",
    style: "Muay Thai",
    camp: "Team Nogueira",
  },
];

