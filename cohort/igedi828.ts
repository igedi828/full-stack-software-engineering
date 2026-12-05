
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Ibrahim Gedi",
    location: "Garissa, Kenya",
    goals: [
        "Become a skilled full-stack software engineer",
        "Build useful digital solutions",
        "Develop professional programming skills",
        "Create opportunities through technology"
    ],
    githubUrl: "https://github.com/igedi828"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}. I am from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}
console.log(introduce(member));
