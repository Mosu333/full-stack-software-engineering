interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Sabra Ismail",
  location: "Garissa",
  goals: ["Learn backend development", "Get a tech job"],
  githubUrl: "https://github.com/Mosu333",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goal is to ${member.goals[0]}.`;
}

console.log(introduce(me));
