// jQuery effect and simple form validation

$(document).ready(function () {
    // Show each content section with a small fade effect.
    $(".section").hide().fadeIn(500);

    // Validate the contact form.
    $("#contactForm").on("submit", function (event) {
        event.preventDefault();

        var name = $("#visitorName").val().trim();
        var email = $("#visitorEmail").val().trim();
        var message = $("#visitorMessage").val().trim();

        if (name === "" || email === "" || message === "") {
            $("#formMessage").text("Please fill in all the fields.");
        } else {
            $("#formMessage").text("Form validation successful. This demo does not send messages.");
            $("#contactForm")[0].reset();
        }
    });
});
