export const testData = {
    url: 'https://ops-merath.web.azm-dev.com/',
    login: {
        username: 'Abdulrahman',
        password: 'Abdulrahman'
    },
    applicant: {
        mobile: '0511122334',
        expectedName: 'محمد فهد عبدالله الشهراني'
    },
    deceased: {
        idNumber: '1000589588',
        dob: '1950/01/01',
        file1Path: 'test-data/DumyFile1.pdf',
        file2Path: 'test-data/DumyFile2.pdf'
    },
    formOverrides: {
        maleChildren: '1',
        wives: '1',
        femaleChildren: '1' // For future use
    },
    witness1: {
        mobile: '0514466445',
        idNumber: '1000366466',
        dob: '1972/07/27'
    },
    witness2: {
        mobile: '0512233115',
        idNumber: '1133557722',
        dob: '1972/07/27'
    },
    dynamic: {
        requestId: '',// Future dynamic data can be stored here
    }
};