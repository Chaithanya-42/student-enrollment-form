// =====================================================
// JPDB CONFIGURATION
// =====================================================

var connToken ="90933448|-31949244935427150|90904156";

var jpdbBaseURL =
    "http://api.login2explore.com:5577";

var jpdbIML =
    "/api/iml";

var jpdbIRL =
    "/api/irl";

var dbName =
    "SCHOOL-DB";

var relationName =
    "STUDENT-TABLE";


// JPDB record number
var recordNumber = 0;


// =====================================================
// PAGE LOAD
// =====================================================

$(document).ready(function () {

    resetForm();

});


// =====================================================
// VALIDATE FORM
// =====================================================

function validateData() {

    var rollNo =
        $("#rollNo").val().trim();

    var fullName =
        $("#fullName").val().trim();

    var studentClass =
        $("#studentClass").val().trim();

    var birthDate =
        $("#birthDate").val().trim();

    var address =
        $("#address").val().trim();

    var enrollmentDate =
        $("#enrollmentDate").val().trim();


    if (rollNo === "") {

        alert("Roll No is required");

        $("#rollNo").focus();

        return "";

    }


    if (fullName === "") {

        alert("Full Name is required");

        $("#fullName").focus();

        return "";

    }


    if (studentClass === "") {

        alert("Class is required");

        $("#studentClass").focus();

        return "";

    }


    if (birthDate === "") {

        alert("Birth Date is required");

        $("#birthDate").focus();

        return "";

    }


    if (address === "") {

        alert("Address is required");

        $("#address").focus();

        return "";

    }


    if (enrollmentDate === "") {

        alert("Enrollment Date is required");

        $("#enrollmentDate").focus();

        return "";

    }


    var jsonObj = {

        rollNo: rollNo,

        fullName: fullName,

        class: studentClass,

        birthDate: birthDate,

        address: address,

        enrollmentDate: enrollmentDate

    };


    return JSON.stringify(jsonObj);

}


// =====================================================
// CREATE PUT REQUEST
// INSERT
// =====================================================

function createPUTRequest(
    token,
    jsonObj,
    database,
    relation
) {

    return JSON.stringify({

        token: token,

        cmd: "PUT",

        dbName: database,

        rel: relation,

        jsonStr: JSON.parse(jsonObj)

    });

}


// =====================================================
// CREATE GET_BY_KEY REQUEST
// FIND STUDENT
// =====================================================

function createGETRequest(
    token,
    database,
    relation,
    jsonObj
) {

    return JSON.stringify({

        token: token,

        cmd: "GET_BY_KEY",

        dbName: database,

        rel: relation,

        jsonStr: JSON.parse(jsonObj)

    });

}


// =====================================================
// CREATE UPDATE REQUEST
// =====================================================

function createUPDATERecordRequest(
    token,
    jsonObj,
    database,
    relation,
    recNo
) {

    var request = {

        token: token,

        cmd: "UPDATE",

        dbName: database,

        rel: relation,

        jsonStr: {}

    };


    request.jsonStr[recNo] =
        JSON.parse(jsonObj);


    return JSON.stringify(request);

}


// =====================================================
// EXECUTE COMMAND
// =====================================================

function executeCommand(
    request,
    url
) {

    var resultObj = null;


    $.ajax({

        url: url,

        type: "POST",

        data: request,

        async: false,


        success: function (result) {

            if (typeof result === "string") {

                resultObj =
                    JSON.parse(result);

            } else {

                resultObj = result;

            }

        },


        error: function (xhr) {

            console.log(
                "JPDB ERROR:",
                xhr.responseText
            );


            try {

                resultObj =
                    JSON.parse(
                        xhr.responseText
                    );

            } catch (e) {

                resultObj = {

                    status: 500,

                    message:
                        "JPDB request failed"

                };

            }

        }

    });


    return resultObj;

}


// =====================================================
// GET STUDENT
// =====================================================

function getStudent() {

    var rollNo =
        $("#rollNo").val().trim();


    console.log(
        "Searching Roll No:",
        rollNo
    );


    if (rollNo === "") {

        resetForm();

        return;

    }


    // =================================================
    // CREATE GET_BY_KEY REQUEST
    // =================================================

    var getRequest =
        createGETRequest(

            connToken,

            dbName,

            relationName,

            JSON.stringify({

                rollNo: rollNo

            })

        );


    // =================================================
    // EXECUTE
    // =================================================

    var resultObj =
        executeCommand(

            getRequest,

            jpdbBaseURL + jpdbIRL

        );


    console.log(
        "GET RESPONSE:",
        resultObj
    );


    // =================================================
    // STUDENT FOUND
    // =================================================

    if (
        resultObj &&
        resultObj.status === 200
    ) {


        var data =
            resultObj.data;


        // Convert string to object
        // if necessary

        if (
            typeof data === "string"
        ) {

            data =
                JSON.parse(data);

        }


        console.log(
            "GET DATA:",
            data
        );


        // =================================================
        // GET JPDB RECORD NUMBER
        // =================================================

        recordNumber =
            data.rec_no;


        // =================================================
        // GET STUDENT RECORD
        // =================================================

        var record =
            data.record;


        console.log(
            "STUDENT RECORD:",
            record
        );


        // =================================================
        // DISPLAY DATA
        // =================================================

        $("#fullName").val(
            record.fullName || ""
        );


        $("#studentClass").val(
            record.class || ""
        );


        $("#birthDate").val(
            convertDate(
                record.birthDate
            )
        );


        $("#address").val(
            record.address || ""
        );


        $("#enrollmentDate").val(
            convertDate(
                record.enrollmentDate
            )
        );


        // =================================================
        // EXISTING RECORD
        // =================================================

        // Roll No disabled

        $("#rollNo").prop(
            "disabled",
            true
        );


        // Other fields enabled

        enableFields();


        // Save disabled

        $("#save").prop(
            "disabled",
            true
        );


        // Change enabled

        $("#change").prop(
            "disabled",
            false
        );


        // Reset enabled

        $("#reset").prop(
            "disabled",
            false
        );


        // Cursor to Full Name

        $("#fullName").focus();


        alert(
            "Student record loaded."
        );


    }

    // =================================================
    // STUDENT NOT FOUND
    // =================================================

    else {

        recordNumber = 0;

        enableNewStudent();

    }

}


// =====================================================
// ENABLE ALL FORM FIELDS
// =====================================================

function enableFields() {

    $("#fullName").prop(
        "disabled",
        false
    );


    $("#studentClass").prop(
        "disabled",
        false
    );


    $("#birthDate").prop(
        "disabled",
        false
    );


    $("#address").prop(
        "disabled",
        false
    );


    $("#enrollmentDate").prop(
        "disabled",
        false
    );

}


// =====================================================
// NEW STUDENT
// =====================================================

function enableNewStudent() {

    recordNumber = 0;


    $("#rollNo").prop(
        "disabled",
        false
    );


    enableFields();


    // Save enabled

    $("#save").prop(
        "disabled",
        false
    );


    // Change disabled

    $("#change").prop(
        "disabled",
        true
    );


    // Reset enabled

    $("#reset").prop(
        "disabled",
        false
    );


    $("#fullName").focus();

}


// =====================================================
// SAVE
// =====================================================

function saveData() {

    var jsonStr =
        validateData();


    if (jsonStr === "") {

        return;

    }


    var putRequest =
        createPUTRequest(

            connToken,

            jsonStr,

            dbName,

            relationName

        );


    var resultObj =
        executeCommand(

            putRequest,

            jpdbBaseURL + jpdbIML

        );


    console.log(
        "SAVE RESPONSE:",
        resultObj
    );


    if (
        resultObj &&
        resultObj.status === 200
    ) {

        alert(
            "Student saved successfully!"
        );


        resetForm();

    }

    else {

        alert(
            "Save failed:\n\n" +
            JSON.stringify(resultObj)
        );

    }

}


// =====================================================
// CHANGE / UPDATE
// =====================================================

function changeData() {

    // Make sure existing record was loaded

    if (recordNumber === 0) {

        alert(
            "No existing student record found."
        );

        return;

    }


    var jsonStr =
        validateData();


    if (jsonStr === "") {

        return;

    }


    console.log(
        "Updating Record:",
        recordNumber
    );


    // =================================================
    // CREATE UPDATE REQUEST
    // =================================================

    var updateRequest =
        createUPDATERecordRequest(

            connToken,

            jsonStr,

            dbName,

            relationName,

            recordNumber

        );


    console.log(
        "UPDATE REQUEST:",
        updateRequest
    );


    // =================================================
    // EXECUTE UPDATE
    // =================================================

    var resultObj =
        executeCommand(

            updateRequest,

            jpdbBaseURL + jpdbIML

        );


    console.log(
        "UPDATE RESPONSE:",
        resultObj
    );


    // =================================================
    // SUCCESS
    // =================================================

    if (
        resultObj &&
        resultObj.status === 200
    ) {

        alert(
            "Student details updated successfully!"
        );


        resetForm();

    }

    else {

        alert(
            "Update failed:\n\n" +
            JSON.stringify(resultObj)
        );

    }

}


// =====================================================
// RESET
// =====================================================

function resetForm() {

    recordNumber = 0;


    // Clear fields

    $("#rollNo").val("");

    $("#fullName").val("");

    $("#studentClass").val("");

    $("#birthDate").val("");

    $("#address").val("");

    $("#enrollmentDate").val("");


    // Roll No enabled

    $("#rollNo").prop(
        "disabled",
        false
    );


    // Other fields disabled

    $("#fullName").prop(
        "disabled",
        true
    );


    $("#studentClass").prop(
        "disabled",
        true
    );


    $("#birthDate").prop(
        "disabled",
        true
    );


    $("#address").prop(
        "disabled",
        true
    );


    $("#enrollmentDate").prop(
        "disabled",
        true
    );


    // Buttons disabled

    $("#save").prop(
        "disabled",
        true
    );


    $("#change").prop(
        "disabled",
        true
    );


    $("#reset").prop(
        "disabled",
        true
    );


    $("#rollNo").focus();

}


// =====================================================
// DATE CONVERSION
// =====================================================

function convertDate(value) {

    if (!value) {

        return "";

    }


    value =
        String(value).trim();


    // yyyy-mm-dd

    if (
        /^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {

        return value;

    }


    // dd-mm-yyyy

    if (
        /^\d{2}-\d{2}-\d{4}$/.test(value)
    ) {

        var p =
            value.split("-");


        return (
            p[2] +
            "-" +
            p[1] +
            "-" +
            p[0]
        );

    }


    // mm/dd/yyyy

    if (
        /^\d{2}\/\d{2}\/\d{4}$/.test(value)
    ) {

        var p =
            value.split("/");


        return (
            p[2] +
            "-" +
            p[0] +
            "-" +
            p[1]
        );

    }


    return value;

}