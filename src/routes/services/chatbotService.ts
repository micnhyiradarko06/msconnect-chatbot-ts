let lastCategory = "";
export const getResponse = (message: string): string => {
    const text = message.toLowerCase();
    const emergencyWords = [
    "fire",
    "smoke",
    "explosion",
    "gas",
    "electrocuted",
    "electric shock",
    "bleeding",
    "collapsed",
    "collapse",
    "emergency"
];

if (emergencyWords.some(word => text.includes(word))) {
    return `⚠️ EMERGENCY DETECTED

• Leave the area immediately if it is unsafe.
• Do not attempt to repair the fault yourself.
• Contact campus security or emergency services.
• Report the exact location immediately.`;
}

    const responses = [

        {
            keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
            reply: "Hello! Welcome to the MS Connect Maintenance AI Assistant. I can help you troubleshoot maintenance issues, provide safety advice, and guide you before a technician arrives. What problem are you experiencing?"
        },

        {
            keywords: ["water", "leak", "pipe", "plumbing", "flood", "tap", "faucet", "burst pipe"],
            reply: "This appears to be a plumbing issue. If water is leaking heavily, avoid allowing it to reach electrical sockets or appliances. If it is safe to do so, close the nearest stop valve to reduce water wastage. Please provide your hostel, room number and the exact location so a plumber can be dispatched quickly."
        },

        {
            keywords: ["toilet", "flush", "bathroom", "washroom", "urinal"],
            reply: "It looks like a toilet or bathroom plumbing issue. If the toilet is overflowing, stop using it immediately and use another washroom if available. Kindly tell me your hostel, floor and room number so maintenance can respond."
        },

        {
            keywords: ["sink", "drain", "blocked", "clogged", "sewer"],
            reply: "A blocked drainage system has been detected. Please avoid pouring chemicals into the drain because they may worsen the problem or damage the pipes. Maintenance should inspect the blockage."
        },

        {
            keywords: ["water pressure", "low water", "no water"],
            reply: "If there is low or no water supply, first check whether nearby rooms are experiencing the same problem. If only your room is affected, report the location so maintenance can investigate."
        },

        {
            keywords: ["electricity", "power", "electrical", "wire", "wiring"],
            reply: "⚠️ This sounds like an electrical fault. Please stay away from exposed wires and never touch electrical equipment with wet hands. If it is safe, switch off the affected circuit from the breaker and wait for a qualified electrician."
        },

        {
            keywords: ["socket", "outlet", "switch", "breaker", "fuse"],
            reply: "Do not continue using a socket or switch that sparks, smells burnt or feels unusually hot. Disconnect any appliances if it is safe to do so and report the fault immediately."
        },

        {
            keywords: ["light", "bulb", "lighting", "lamp", "led"],
            reply: "The lighting fixture may require repair or replacement. If the bulb is flickering continuously or making unusual sounds, switch it off and wait for maintenance."
        },

        {
            keywords: ["generator", "inverter", "battery", "backup"],
            reply: "Please do not attempt to repair generators or backup electrical systems yourself. Report the issue and allow trained maintenance personnel to inspect the equipment safely."
        },

        {
            keywords: ["wifi", "internet", "network", "router", "connection"],
            reply: "Before reporting, try turning your Wi-Fi off and back on. Restart your phone or laptop, reconnect to the network and confirm whether other users have the same problem. If the issue continues, please provide your hostel and room number."
        },

        {
            keywords: ["computer", "printer", "scanner", "laptop", "desktop"],
            reply: "Restart the affected device if possible and note any error messages displayed. If the problem persists, technical support should inspect the equipment."
        },

        {
            keywords: ["ac", "air condition", "air conditioner", "cooling", "hvac"],
            reply: "Ensure the air conditioner is switched on correctly and the remote batteries are working. If water is leaking from the unit or you hear unusual noises, switch it off and wait for maintenance."
        },

        {
            keywords: ["fan", "ventilation", "vent", "airflow"],
            reply: "The ventilation system may require inspection. Please avoid inserting objects into the fan or ventilation opening while it is operating."
        },

        {
            keywords: ["door", "gate", "entrance", "exit"],
            reply: "Please check whether something is blocking the door. Avoid forcing it open or closed because this could cause additional damage. If it remains stuck, maintenance should inspect it."
        },
                {
            keywords: ["lock", "key", "padlock", "security"],
            reply: "Avoid forcing the lock if the key refuses to turn. If you are locked out, remain calm and report your location so maintenance can assist you."
        },

        {
            keywords: ["window", "glass", "frame", "shutter"],
            reply: "If the window glass is broken, keep everyone away from the area and do not touch the broken glass. Report the exact location so maintenance can replace it safely."
        },

        {
            keywords: ["wall", "paint", "crack", "hole", "damage"],
            reply: "Building maintenance should inspect the affected area. If the crack appears to be growing or looks structural, keep away from the area until it has been inspected."
        },

        {
            keywords: ["ceiling", "roof", "roofing", "leaking roof"],
            reply: "Roof or ceiling damage should be inspected urgently. If water is leaking near lights or electrical appliances, avoid the area and report it immediately."
        },

        {
            keywords: ["floor", "tile", "tiles", "carpet", "pavement"],
            reply: "Please be careful around damaged tiles or slippery floors to avoid injury. Report the exact location so maintenance can repair it."
        },

        {
            keywords: ["fire", "smoke", "burning", "flame", "alarm"],
            reply: "🚨 This is an emergency. Leave the area immediately, warn nearby people, avoid using elevators and contact campus security or emergency services. Only use a fire extinguisher if the fire is very small and you are trained."
        },

        {
            keywords: ["emergency", "urgent", "danger", "hazard"],
            reply: "Your safety comes first. Move to a safe location if necessary and notify campus security or emergency services immediately before waiting for maintenance."
        },

        {
            keywords: ["elevator", "lift"],
            reply: "If someone is trapped inside the elevator, do not attempt to force the doors open. Contact security and maintenance immediately."
        },

        {
            keywords: ["stairs", "staircase", "handrail"],
            reply: "If a staircase or handrail is damaged, avoid using it if possible and report the exact location to prevent accidents."
        },

        {
            keywords: ["parking", "car park", "garage"],
            reply: "Please describe the parking facility issue and provide its location. If the issue presents a danger to vehicles or pedestrians, keep people away from the area until maintenance arrives."
        },

        {
            keywords: ["camera", "cctv", "surveillance"],
            reply: "Security equipment should only be handled by authorized personnel. Please describe the fault and its location so technical staff can inspect it."
        },

        {
            keywords: ["projector", "screen", "conference room"],
            reply: "Try restarting the projector if it is safe to do so. If the issue persists, report the room number and describe the problem."
        },

                {
            keywords: ["painting", "paint peeling", "peeling paint", "repaint", "paint job"],
            reply: "Peeling or damaged paint has been noted. Avoid scratching the area further and report the exact location for repainting."
        },
        {
            keywords: ["mold", "mould", "fungus", "damp wall", "moisture"],
            reply: "Mold or dampness may pose a health risk. Avoid prolonged exposure, keep the room ventilated, and report it for maintenance."
        },
        {
            keywords: ["broken chair", "broken desk", "damaged furniture", "chair leg", "table leg"],
            reply: "Please avoid using the damaged furniture to prevent injury. Maintenance will inspect or replace it."
        },
        {
            keywords: ["broken bed", "bed", "bunk", "mattress"],
            reply: "Please avoid sleeping on a damaged bed if it is unsafe. Report the issue so maintenance can repair or replace it."
        },
        {
            keywords: ["wardrobe", "locker", "cabinet", "cupboard"],
            reply: "A storage unit problem has been detected. Please report whether it is jammed, broken or cannot be locked."
        },
        {
            keywords: ["door handle", "handle", "knob"],
            reply: "A faulty door handle should be repaired promptly. Avoid forcing it open to prevent further damage."
        },
        {
            keywords: ["water shortage", "no water", "water not flowing"],
            reply: "Please check whether nearby rooms have water. If the problem affects multiple rooms, report it immediately as it may indicate a supply issue."
        },
        {
            keywords: ["overflow", "overflowing", "drain overflowing"],
            reply: "Avoid using the affected drain until maintenance arrives. If possible, keep the area clear to reduce flooding."
        },
        {
            keywords: ["burst pipe", "pipe burst"],
            reply: "If it is safe, shut off the nearest water stop valve to reduce water wastage. Stay away from electrical equipment in wet areas and report the location immediately."
        },
        {
            keywords: ["short circuit", "spark", "sparking"],
            reply: "Do not touch the affected equipment. If it is safe, switch off power from the main breaker and wait for an electrician."
        },
        {
            keywords: ["electric shock", "shocked"],
            reply: "Do not touch exposed electrical components. If someone has been shocked, disconnect power if it is safe and seek emergency assistance immediately."
        },
        {
            keywords: ["power outage", "blackout", "lights off"],
            reply: "Check whether nearby rooms are also affected. If the outage is local to your room, report it for electrical inspection."
        },
        {
            keywords: ["internet slow", "slow wifi", "wifi slow"],
            reply: "Try turning Wi-Fi off and back on, move closer to the router, and reconnect. If the issue persists, report the problem."
        },
        {
            keywords: ["wifi not working", "can't connect", "cannot connect"],
            reply: "Restart Wi-Fi on your device, forget the network and reconnect. If other users are also affected, report the outage."
        },
        {
            keywords: ["air conditioner leaking", "ac leaking"],
            reply: "Turn off the air conditioner to prevent further leakage and report the issue for inspection."
        },
        {
            keywords: ["fan not working", "fan stopped"],
            reply: "Switch the fan off and avoid forcing it to rotate manually. Maintenance should inspect the motor."
        },
        {
            keywords: ["strange smell", "bad smell", "odour", "odor"],
            reply: "Please identify where the smell is coming from if possible. If it resembles burning wires or gas, leave the area immediately and report it."
        },
        {
            keywords: ["gas leak", "gas smell"],
            reply: "Leave the area immediately, avoid lighting matches or operating electrical switches, and notify emergency personnel."
        },
        {
            keywords: ["broken window", "shattered glass", "glass broken"],
            reply: "Stay away from broken glass and keep others clear of the area until maintenance replaces it."
        },
        {
            keywords: ["rain leaking", "rain entering", "roof leak during rain"],
            reply: "Move valuables away from the leak if it is safe. Avoid standing water near electrical outlets and report the issue immediately."
        },
        {
            keywords: ["pest", "rats", "rat", "cockroach", "cockroaches", "ants", "termites"],
            reply: "A pest control request should be submitted. Keep food properly sealed until the issue is resolved."
        },
        {
            keywords: ["mosquito", "mosquitoes"],
            reply: "Remove any standing water if possible and report areas with heavy mosquito activity for sanitation attention."
        },
        {
            keywords: ["blocked toilet", "toilet blocked"],
            reply: "Please stop using the toilet to prevent overflow and report the blockage to plumbing maintenance."
        },
        {
            keywords: ["dustbin full", "bin full", "overflowing bin"],
            reply: "The sanitation team should empty the bin. Avoid leaving waste around it to maintain hygiene."
        },
        {
            keywords: ["slippery floor", "slippery", "wet floor"],
            reply: "Be careful when walking in the area and alert others nearby. Report the location so it can be cleaned or repaired."
        },
        {
            keywords: ["broken stairs", "damaged stairs"],
            reply: "Avoid using the damaged staircase if another route is available and report the exact location immediately."
        },
        {
            keywords: ["broken road", "pothole", "road damage"],
            reply: "Road or walkway damage has been noted. Please provide the exact location for maintenance."
        },
        {
            keywords: ["noise", "loud noise", "generator noise"],
            reply: "Please indicate the source of the noise so the appropriate maintenance team can investigate."
        },
        {
            keywords: ["water on floor", "floor flooded"],
            reply: "Avoid walking through flooded areas, especially where electrical equipment is nearby. Report the location immediately."
        },
        {
            keywords: ["maintenance hours", "working hours", "office hours"],
            reply: "Maintenance requests can be submitted at any time. Emergency issues should be reported immediately for urgent attention."
        },
        {
            keywords: ["help", "assist me", "support"],
            reply: "I'm here to help with maintenance-related concerns. Please describe the issue you're experiencing."
        },

        {
            keywords: ["chair", "desk", "table", "furniture"],
            reply: "Avoid using damaged furniture because it could cause injury. Please describe the damaged item and provide its location."
        },

        {
            keywords: ["cleaning", "dirty", "dust", "trash", "waste", "sanitation", "garbage"],
            reply: "Please provide the exact location and describe the sanitation issue. If there is a spill, keep people away from the area until it has been cleaned."
        },

        {
            keywords: ["garden", "grass", "tree", "landscape"],
            reply: "Grounds maintenance should inspect the area. Please avoid damaged trees or hanging branches until they have been removed safely."
        },

        {
            keywords: ["water heater", "heater", "boiler", "hot water"],
            reply: "If you notice leaking water, unusual noises or the smell of gas, move away from the heater and report the issue immediately. Do not attempt repairs yourself."
        },

        {
            keywords: ["technician", "engineer", "maintenance staff"],
            reply: "Once your maintenance report contains the exact location and description of the issue, the appropriate technician will be assigned."
        },

        {
            keywords: ["report", "ticket", "request", "complaint"],
            reply: "To help maintenance respond quickly, please include your hostel or building, room number, exact location, description of the issue, when it started and whether it is an emergency."
        },

        {
            keywords: ["thanks", "thank you", "thank"],
            reply: "You're welcome. I'm always here to help with maintenance issues. Stay safe and don't hesitate to ask if you need further assistance."
        }

    ];

    const matchedReplies: string[] = [];

for (const item of responses) {
    if (item.keywords.some(keyword => text.includes(keyword))) {
        matchedReplies.push(item.reply);

        if (
            item.keywords.includes("water") ||
            item.keywords.includes("leak") ||
            item.keywords.includes("pipe")
        ) {
            lastCategory = "plumbing";
        }

        else if (
            item.keywords.includes("electricity") ||
            item.keywords.includes("power") ||
            item.keywords.includes("electrical")
        ) {
            lastCategory = "electrical";
        }

        else if (
            item.keywords.includes("wifi") ||
            item.keywords.includes("internet")
        ) {
            lastCategory = "wifi";
        }

        else if (
            item.keywords.includes("chair") ||
            item.keywords.includes("desk")
        ) {
            lastCategory = "carpentry";
        }

        else if (
            item.keywords.includes("cleaning") ||
            item.keywords.includes("trash")
        ) {
            lastCategory = "sanitation";
        }
    }
}

if (matchedReplies.length > 0) {
    return matchedReplies.join("\n\n");
}

if (matchedReplies.length > 0) {
    return matchedReplies.join("\n\n");
}

if (lastCategory === "plumbing") {

    if (
        text.includes("yes") ||
        text.includes("still") ||
        text.includes("not fixed")
    ) {
        return "Since the plumbing issue still exists, please report the exact location, whether water is still flowing, and avoid standing water if electricity is nearby.";
    }
}

if (lastCategory === "electrical") {

    if (
        text.includes("yes") ||
        text.includes("still") ||
        text.includes("not fixed")
    ) {
        return "Do not touch exposed wires or wet electrical equipment. If it is safe, switch off the power supply and wait for an electrician.";
    }
}

if (lastCategory === "wifi") {

    if (
        text.includes("yes") ||
        text.includes("still") ||
        text.includes("not working")
    ) {
        return "Please restart your device, reconnect to the Wi-Fi, and move closer to the router. If the problem persists, report the building and room number.";
    }
}

const unknownReplies = [
    "I'm designed to assist with campus maintenance issues. Please describe a plumbing, electrical, Wi-Fi, carpentry, sanitation or facility problem.",
    "I couldn't identify a maintenance issue from your message. Could you explain the problem differently?",
    "That doesn't seem related to maintenance. If you're reporting a campus facility problem, I'd be happy to help.",
    "Please describe the maintenance problem in more detail so I can suggest the right solution."
];

return unknownReplies[Math.floor(Math.random() * unknownReplies.length)];
};