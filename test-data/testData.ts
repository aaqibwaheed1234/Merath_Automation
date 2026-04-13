export const testData = {
    url: 'https://ops-merath.web.azm-dev.com/',
    apiUrl: 'https://ops-merath.api.azm-dev.com',

    // url: 'https://qa-squadb-merath.web.azm-dev.com',
    // apiUrl: 'https://qa-squadb-merath.api.azm-dev.com'

    login: {
        username: "Abdulrahman",
        password: "Abdulrahman"
    },

    applicant: {
        mobile: "0511122334",
        expectedName: "محمد فهد عبدالله الشهراني"
    },

    deceased: {
        idNumber: "1051865564",
        dob: "1940/01/01",
        file1Path: "test-data/DumyFile1.pdf",
        file2Path: "test-data/DumyFile2.pdf"
    },

    formOverrides: {
        radios: {
            "1":   "0",
            "2":   "0",
            "3":   "0",
            "4":   "0",
            "5":   "0",
            "6":   "0",
            "7":   "0",
            "8":   "0",
            "9":   "0",
            "42":  "1",
            "100": "0",
            "50":  "0",
            "13":  "0",
            "22":  "0",
        },
        numbers: {
            "10":  "1",
            "11":  "1",
            "12":  "1",
            "14":  "0",
            "15":  "0",
            "16":  "0",
            "17":  "0",
            "19":  "0",
            "20":  "0",
            "21":  "0",
            "23":  "0",
            "24":  "0",
            "25":  "0",
            "26":  "0",
            "27":  "0",
            "28":  "0",
            "29":  "0",
            "30":  "0",
            "31":  "0",
            "32":  "0",
            "33":  "0",
            "34":  "0",
            "35":  "0",
            "36":  "0",
            "37":  "0",
            "38":  "0",
            "39":  "0",
            "40":  "0",
            "41":  "0",
            "101": "0",
        }
    },

    witness1: {
        mobile: "0514466445",
        idNumber: "1000366466",
        dob: "1972/07/27"
    },

    witness2: {
        mobile: "0512233115",
        idNumber: "1133557722",
        dob: "1972/07/27"
    },

    dynamic: {
        requestId: '472770'
    },

    // Heirs — add as many as needed, heir1 is always first priority
    heirs: [
       
        {
            name: "وليد خالد بن سليمان الشلاش",
            username: "waleed",
            password: "waleed"
        }
        // Add more heirs here if needed
    ]
};
