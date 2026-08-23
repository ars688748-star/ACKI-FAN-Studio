import type { UniverseIntelligenceSource } from "../UniverseIntelligenceBridge.js";

export class ACKIOSIntelligenceSource {

    public collect():
        UniverseIntelligenceSource[] {

        return [

            {
                id: "ackios-core",
                name: "ACKIOS Core",
                type: "star",
                role: "core",
                score: 100
            },

            {
                id: "brain",
                name: "Brain",
                type: "planet",
                role: "subsystem",
                parentId: "ackios-core",
                score: 95,
                orbitRadius: 180,
                orbitAngle: 0
            },

            {
                id: "cognition",
                name: "Cognition",
                type: "moon",
                role: "module",
                parentId: "brain",
                score: 92,
                orbitRadius: 55,
                orbitAngle: 0.8
            },

            {
                id: "memory",
                name: "Memory",
                type: "moon",
                role: "module",
                parentId: "brain",
                score: 94,
                orbitRadius: 75,
                orbitAngle: 2.2
            },

            {
                id: "intelligence",
                name: "Intelligence",
                type: "planet",
                role: "subsystem",
                parentId: "ackios-core",
                score: 90,
                orbitRadius: 280,
                orbitAngle: 2.1
            },

            {
                id: "runtime",
                name: "Runtime",
                type: "planet",
                role: "subsystem",
                parentId: "ackios-core",
                score: 96,
                orbitRadius: 380,
                orbitAngle: 4.2
            },

            {
                id: "workspace",
                name: "Workspace",
                type: "planet",
                role: "subsystem",
                parentId: "ackios-core",
                score: 91,
                orbitRadius: 470,
                orbitAngle: 5.4
            },

            {
                id: "dashboard",
                name: "Dashboard",
                type: "satellite",
                role: "infrastructure",
                parentId: "runtime",
                score: 88,
                orbitRadius: 70,
                orbitAngle: 1.4
            }

        ];

    }

}
