import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PortfolioData {
    title: string;
    projects: Array<Project>;
    fullName: string;
    email: string;
    website: string;
    experience: Array<Experience>;
    skills: Array<Skill>;
    location: string;
}
export interface Project {
    title: string;
    link?: string;
    description: string;
    github: string;
}
export interface Skill {
    name: string;
    category: string;
}
export interface Experience {
    title: string;
    description: string;
    github: string;
    startDate: string;
}
export interface backendInterface {
    getPortfolioData(): Promise<PortfolioData>;
    getProjects(): Promise<Array<Project>>;
    getSkills(): Promise<Array<Skill>>;
}
