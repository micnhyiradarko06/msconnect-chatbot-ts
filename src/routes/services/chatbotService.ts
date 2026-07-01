export const getResponse = (message: string): string => {
    const text = message.toLowerCase();

    const responses = [
        {
            keywords: ["hello", "hi", "hey", "good morning", "good afternoon"],
            reply: "Hello! How can I help you with maintenance issues today?"
        },
        {
            keywords: ["water", "leak", "pipe", "plumbing", "flood", "tap", "faucet"],
            reply: "This appears to be a plumbing issue. Please report the location and severity."
        },
        {
            keywords: ["toilet", "flush", "bathroom", "washroom", "urinal"],
            reply: "A plumbing technician may be required. Please describe the issue in detail."
        },
        {
            keywords: ["sink", "drain", "blocked", "clogged", "sewer"],
            reply: "A drainage issue has been detected. Maintenance should inspect it."
        },
        {
            keywords: ["electricity", "power", "electrical", "wire", "wiring"],
            reply: "Please avoid exposed wires and report electrical faults immediately."
        },
        {
            keywords: ["socket", "outlet", "switch", "breaker", "fuse"],
            reply: "An electrical inspection may be required."
        },
        {
            keywords: ["light", "bulb", "lighting", "lamp", "led"],
            reply: "The lighting fixture may require repair or replacement."
        },
        {
            keywords: ["generator", "inverter", "battery", "backup"],
            reply: "Check the backup power source and verify connections."
        },
        {
            keywords: ["wifi", "internet", "network", "router", "connection"],
            reply: "Restart network equipment and verify connectivity."
        },
        {
            keywords: ["computer", "printer", "scanner", "laptop", "desktop"],
            reply: "Please contact technical support for equipment-related issues."
        },
        {
            keywords: ["ac", "air condition", "air conditioner", "cooling", "hvac"],
            reply: "Check filters and power supply. Maintenance may be needed."
        },
        {
            keywords: ["fan", "ventilation", "vent", "airflow"],
            reply: "The ventilation system may require inspection."
        },
        {
            keywords: ["door", "gate", "entrance", "exit"],
            reply: "Please check for physical obstructions or damaged hinges."
        },
        {
            keywords: ["lock", "key", "padlock", "security"],
            reply: "A lock repair or replacement may be required."
        },
        {
            keywords: ["window", "glass", "frame", "shutter"],
            reply: "Window maintenance may be required."
        },
        {
            keywords: ["wall", "paint", "crack", "hole", "damage"],
            reply: "Building maintenance should inspect the affected area."
        },
        {
            keywords: ["ceiling", "roof", "roofing", "leaking roof"],
            reply: "Roof or ceiling damage should be inspected urgently."
        },
        {
            keywords: ["floor", "tile", "tiles", "carpet", "pavement"],
            reply: "Flooring issues should be assessed by maintenance staff."
        },
        {
            keywords: ["fire", "smoke", "burning", "flame", "alarm"],
            reply: "Follow emergency procedures immediately and contact emergency services."
        },
        {
            keywords: ["emergency", "urgent", "danger", "hazard"],
            reply: "This appears to be urgent. Please notify emergency personnel."
        },
        {
            keywords: ["elevator", "lift"],
            reply: "Elevator issues require specialized maintenance support."
        },
        {
            keywords: ["stairs", "staircase", "handrail"],
            reply: "Please report the location for safety inspection."
        },
        {
            keywords: ["parking", "car park", "garage"],
            reply: "Parking facility maintenance may be required."
        },
        {
            keywords: ["camera", "cctv", "surveillance"],
            reply: "Security equipment issues should be reported to technical staff."
        },
        {
            keywords: ["projector", "screen", "conference room"],
            reply: "Conference equipment may require technical assistance."
        },
        {
            keywords: ["chair", "desk", "table", "furniture"],
            reply: "Furniture maintenance has been noted."
        },
        {
            keywords: ["cleaning", "dirty", "dust", "trash", "waste"],
            reply: "Cleaning services may be required."
        },
        {
            keywords: ["garden", "grass", "tree", "landscape"],
            reply: "Grounds maintenance should inspect the area."
        },
        {
            keywords: ["water heater", "heater", "boiler", "hot water"],
            reply: "The heating system may require maintenance."
        },
        {
            keywords: ["technician", "engineer", "maintenance staff"],
            reply: "A technician can be assigned after a report is submitted."
        },
        {
            keywords: ["report", "ticket", "request", "complaint"],
            reply: "Please provide full details so a maintenance report can be created."
        },
        {
            keywords: ["thanks", "thank you"],
            reply: "You're welcome. Let me know if you need further assistance."
        }
    ];

    for (const item of responses) {
        if (item.keywords.some(keyword => text.includes(keyword))) {
            return item.reply;
        }
    }

    return "I am a maintenance support chatbot. Please describe your issue in more detail.";
};