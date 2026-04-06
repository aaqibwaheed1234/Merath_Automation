export const testData = {
    url: "https://ops-merath.web.azm-dev.com/",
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
            "1":   "0",  // Is the father alive
            "2":   "0",  // Is father of deceased alive
            "3":   "0",  // Is father of father alive
            "4":   "0",  // Is mother alive
            "5":   "0",  // Is mother's mother alive
            "6":   "0",  // Is father's mother alive
            "7":   "0",  // Is mother of deceased alive
            "8":   "0",  // Is mother of father alive
            "9":   "0",  // Is father's mother alive (2nd)
            "42":  "1",  // Had deceased been married before
            "100": "0",  // Was deceased's husband alive
            "50":  "0",  // Is there a pregnant wife
            "13":  "0",  // Divorced wife who is pregnant
            "22":  "0",  // Are there living sisters
        },
        numbers: {
            "10":  "1",  // Number of wives
            "11":  "1",  // Living male children
            "12":  "1",  // Daughters alive
            "14":  "0",  // Son's children alive
            "15":  "0",  // Daughters of son alive
            "16":  "0",  // Grandson's children
            "17":  "0",  // Granddaughters
            "19":  "0",  // Maternal sisters
            "20":  "0",  // Male maternal brothers
            "21":  "0",  // Full siblings
            "23":  "0",  // Full sisters
            "24":  "0",  // Half-brothers same father
            "25":  "0",  // Sisters from father
            "26":  "0",  // Sons of full brother
            "27":  "0",  // Children of half-brother
            "28":  "0",  // Children of brother's children
            "29":  "0",  // Children of half-brother 2nd
            "30":  "0",  // Full paternal uncles
            "31":  "0",  // Paternal uncles
            "32":  "0",  // Paternal cousins 1
            "33":  "0",  // Paternal cousins 2
            "34":  "0",  // Children of paternal uncle
            "35":  "0",  // Children of paternal cousins
            "36":  "0",  // Paternal uncles father's 1
            "37":  "0",  // Paternal uncles father's 2
            "38":  "0",  // Father's paternal cousins
            "39":  "0",  // Paternal cousins 3
            "40":  "0",  // Children of father's paternal uncles
            "41":  "0",  // Paternal cousins 4
            "101": "0",  // Full and half-brothers and sisters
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
        requestId: "4631826"
    }
};