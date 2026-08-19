function viewProperty(type) {

    window.location.href =
        "pages/property.html?type=" +
        encodeURIComponent(type);

}
/* =====================================
   PROPERTY WEBSITE SOURCES
===================================== */


function getSourceSearchData() {

    const city =
        document.getElementById(
            "sourceCity"
        ).value;


    const type =
        document.getElementById(
            "sourceType"
        ).value;


    const purpose =
        document.getElementById(
            "sourcePurpose"
        ).value;


    return {
        city: city,
        type: type,
        purpose: purpose
    };

}



function searchSource(source) {

    const data =
        getSourceSearchData();


    const city =
        encodeURIComponent(
            data.city
        );


    const type =
        encodeURIComponent(
            data.type
        );


    let url = "";



    /* ZAMEEN */

    if (source === "zameen") {

        url =
            "https://www.zameen.com/";

    }



    /* OLX */

    else if (source === "olx") {

        url =
            "https://www.olx.com.pk/";

    }



    /* GRAANA */

    else if (source === "graana") {

        url =
            "https://www.graana.com/";

    }



    /* LAMUDI */

    else if (source === "lamudi") {

        url =
            "https://www.lamudi.pk/";

    }



    /* AGENCY21 */

    else if (source === "agency21") {

        url =
            "https://www.agency21.com.pk/";

    }



    if (url !== "") {

        window.open(
            url,
            "_blank"
        );

    }

}



function searchAllSources() {

    searchSource("zameen");

    setTimeout(
        function() {

            searchSource("olx");

        },
        300
    );

}
/* =========================
   ADD YOUR LAND
========================= */


function openLandForm() {

    document
        .getElementById("landModal")
        .classList.add("active");

}


function closeLandForm() {

    document
        .getElementById("landModal")
        .classList.remove("active");

}



/* IMAGE PREVIEW */

function previewLandImage(event) {

    const file =
        event.target.files[0];


    if (!file) {

        return;

    }


    const preview =
        document.getElementById(
            "imagePreview"
        );


    preview.src =
        URL.createObjectURL(file);


    preview.style.display =
        "block";

}



/* SUBMIT */

function submitLand() {


    const image =
        document.getElementById(
            "landImage"
        ).files[0];


    const title =
        document.getElementById(
            "landTitle"
        ).value.trim();


    const type =
        document.getElementById(
            "landType"
        ).value;


    const area =
        document.getElementById(
            "landArea"
        ).value;


    const unit =
        document.getElementById(
            "areaUnit"
        ).value;


    const location =
        document.getElementById(
            "landLocation"
        ).value.trim();


    const purpose =
        document.getElementById(
            "landPurpose"
        ).value;


    const price =
        document.getElementById(
            "landPrice"
        ).value;


    const description =
        document.getElementById(
            "landDescription"
        ).value.trim();


    const contact =
        document.getElementById(
            "landContact"
        ).value.trim();



    /* VALIDATION */

    if (!image) {

        alert(
            "Please upload a picture of your land."
        );

        return;

    }


    if (!title ||
        !type ||
        !area ||
        !location ||
        !purpose ||
        !price ||
        !contact) {

        alert(
            "Please fill all required fields."
        );

        return;

    }



    /* SUCCESS */

    alert(
        "🎉 Your land has been added successfully!"
    );


    closeLandForm();


    console.log({

        image: image.name,

        title: title,

        type: type,

        area:
            area + " " + unit,

        location: location,

        purpose: purpose,

        price:
            "PKR " + price,

        description: description,

        contact: contact

    });

}
function goToProperties() {

    document
        .getElementById("properties")
        .scrollIntoView({
            behavior: "smooth"
        });

}