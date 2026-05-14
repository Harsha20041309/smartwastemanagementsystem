const translations = {
    English: {
        Dry: {
            Child: "Put this in the blue bin! It's dry stuff! 🟦",
            Adult: "Dispose in the dry waste bin. It can be recycled or processed separately.",
            Elderly: "PLEASE PUT THIS IN THE DRY WASTE BIN (BLUE). IT IS IMPORTANT FOR THE ENVIRONMENT."
        },
        Wet: {
            Child: "Put this in the green bin! It's for plants and food! 🟩",
            Adult: "Dispose in the wet waste bin. This will be composted.",
            Elderly: "PLEASE PUT THIS IN THE WET WASTE BIN (GREEN). IT WILL BE USED FOR COMPOST."
        },
        Recyclable: {
            Child: "Save this! We can make new things from it! ♻️",
            Adult: "This item is recyclable. Clean it and place it in the recycling bin.",
            Elderly: "THIS ITEM CAN BE RECYCLED. PLEASE CLEAN IT AND PLACE IT IN THE RECYCLING BIN."
        },
        Hazardous: {
            Child: "Stop! Ask an adult for help. This is dangerous! ⚠️",
            Adult: "Warning: Hazardous waste. Do not mix with regular waste. Follow local disposal guidelines.",
            Elderly: "WARNING: HAZARDOUS WASTE. PLEASE HANDLE WITH CARE AND DISPOSE AT DESIGNATED CENTERS."
        },
        Impact: "Environmental Impact",
        Risks: "Health Risks"
    },
    Telugu: {
        Dry: {
            Child: "దీన్ని నీలిరంగు డబ్బాలో వేయండి! ఇది పొడి చెత్త! 🟦",
            Adult: "పొడి చెత్త బుట్టలో వేయండి. దీనిని విడిగా రీసైకిల్ చేయవచ్చు.",
            Elderly: "దయచేసి దీన్ని పొడి చెత్త బుట్టలో (నీలం) వేయండి. ఇది పర్యావరణానికి చాలా ముఖ్యం."
        },
        Wet: {
            Child: "దీన్ని ఆకుపచ్చ డబ్బాలో వేయండి! ఇది ఆహారం! 🟩",
            Adult: "తడి చెత్త బుట్టలో వేయండి. ఇది ఎరువుగా మారుతుంది.",
            Elderly: "దయచేసి దీన్ని తడి చెత్త బుట్టలో (ఆకుపచ్చ) వేయండి. ఇది ఎరువుగా ఉపయోగించబడుతుంది."
        },
        Recyclable: {
            Child: "దీన్ని దాచండి! మనం దీనితో కొత్త వస్తువులు చేయవచ్చు! ♻️",
            Adult: "ఈ వస్తువును రీసైకిల్ చేయవచ్చు. శుభ్రం చేసి రీసైక్లింగ్ బిన్‌లో వేయండి.",
            Elderly: "ఈ వస్తువును రీసైకిల్ చేయవచ్చు. దయచేసి దీన్ని శుభ్రం చేసి రీసైక్లింగ్ బిన్‌లో వేయండి."
        },
        Hazardous: {
            Child: "ఆగండి! పెద్దల సహాయం తీసుకోండి. ఇది ప్రమాదకరం! ⚠️",
            Adult: "హెచ్చరిక: ప్రమాదకరమైన చెత్త. సాధారణ చెత్తతో కలపవద్దు.",
            Elderly: "హెచ్చరిక: ప్రమాదకరమైన చెత్త. దయచేసి జాగ్రత్తగా ఉండండి మరియు కేటాయించిన కేంద్రాలలో పారవేయండి."
        },
        Impact: "పర్యావరణ ప్రభావం",
        Risks: "ఆరోగ్య ప్రమాదాలు"
    },
    Hindi: {
        Dry: {
            Child: "इसे नीले डिब्बे में डालें! यह सूखा कचरा है! 🟦",
            Adult: "सूखे कचरे के डिब्बे में डालें। इसे अलग से संसाधित किया जा सकता है।",
            Elderly: "कृपया इसे सूखे कचरे के डिब्बे (नीले) में डालें। यह पर्यावरण के लिए महत्वपूर्ण है।"
        },
        Wet: {
            Child: "इसे हरे डिब्बे में डालें! यह गीला कचरा है! 🟩",
            Adult: "गीले कचरे के डिब्बे में डालें। इससे खाद बनेगी।",
            Elderly: "कृपया इसे गीले कचरे के डिब्बे (हरे) में डालें। इसका उपयोग खाद के लिए किया जाएगा।"
        },
        Recyclable: {
            Child: "इसे बचाएं! हम इससे नई चीजें बना सकते हैं! ♻️",
            Adult: "यह वस्तु पुनर्चक्रण योग्य है। इसे साफ करें और रीसाइक्लिंग बिन में डालें।",
            Elderly: "यह वस्तु पुनर्चक्रण योग्य है। कृपया इसे साफ करें और रीसाइक्लिंग बिन में डालें।"
        },
        Hazardous: {
            Child: "रुकें! किसी बड़े की मदद लें। यह खतरनाक है! ⚠️",
            Adult: "चेतावनी: खतरनाक कचरा। नियमित कचरे के साथ न मिलाएँ।",
            Elderly: "चेतावनी: खतरनाक कचरा। कृपया सावधानी से संभालें और निर्दिष्ट केंद्रों पर निपटान करें।"
        },
        Impact: "पर्यावरणीय प्रभाव",
        Risks: "स्वास्थ्य जोखिम"
    }
};

exports.getPersonalizedGuidance = (ageGroup, language, category) => {
    const lang = translations[language] || translations.English;
    const cat = lang[category] || lang.Dry;
    const guidance = cat[ageGroup] || cat.Adult;
    
    return {
        guidance,
        impactLabel: lang.Impact,
        risksLabel: lang.Risks,
        audioFlag: ageGroup === 'Elderly'
    };
};
