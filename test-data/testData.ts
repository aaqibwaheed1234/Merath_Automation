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
        maleChildren: '1',
        radios: {
            "1":   "0",  // Is the father alive?
            "2":   "0",  // Is the father's father alive?
            "3":   "0",  // Is the father of the father alive?
            "4":   "0",  // Is the mother alive?
            "5":   "0",  // Is the mother's mother alive?
            "6":   "0",  // Is the father's mother alive?
            "7":   "0",  // Is the mother of the deceased still alive?
            "8":   "0",  // Is the mother of the father alive?
            "9":   "0",  // Is the father's mother alive?
            "42":  "1",  // Had the deceased been married before?
            "100": "0",  // Was the deceased's husband alive at time of death?
            "50":  "0",  // Is there a pregnant wife?
            "13":  "0",  // Is there a divorced pregnant woman?
            "22":  "0",  // Are there any living sisters?
        },
        numbers: {
            "10":  "1",  // Number of wives
            "11":  "1",  // Number of living male children (sons)
            "12":  "1",  // Number of daughters alive
            "14":  "0",  // Number of son's children (grandsons) alive
            "15":  "0",  // Number of son's daughters (granddaughters from son) alive
            "16":  "0",  // Number of grandson's children alive
            "17":  "0",  // Number of granddaughters alive
            "19":  "0",  // Number of maternal sisters alive
            "20":  "0",  // Number of male maternal brothers alive
            "21":  "0",  // Number of full siblings alive
            "23":  "0",  // Number of full sisters alive
            "24":  "0",  // Number of half-brothers (same father) alive
            "25":  "0",  // Number of half-sisters (same father) alive
            "26":  "0",  // Number of sons of full brother alive
            "27":  "0",  // Number of children of half-brother
            "28":  "0",  // Number of children of brother's children
            "29":  "0",  // Number of children of half-brother
            "30":  "0",  // Number of full paternal uncles
            "31":  "0",  // Number of paternal uncles
            "32":  "0",  // Number of paternal cousins
            "33":  "0",  // Number of paternal cousins
            "34":  "0",  // Number of children of paternal uncle
            "35":  "0",  // Number of children of paternal cousins
            "36":  "0",  // Number of paternal uncles
            "37":  "0",  // Number of paternal uncles
            "38":  "0",  // Number of paternal cousins of the father
            "39":  "0",  // Number of paternal cousins
            "40":  "0",  // Number of children of father's paternal uncles
            "41":  "0",  // Number of paternal cousins
            "101": "0",  // Number of full and half-brothers and sisters (same mother or father)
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
        requestId: '1065748715'
    },

    heirs: [
        {
            name: "وليد خالد بن سليمان الشلاش",
            username: "waleed",
            password: "waleed"
        }
    ]
};