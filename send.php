<?php

// Email aad rabto in fariinta u aado
$to = "cwahaab1@gmail.com";

// Hubi in form la diray
if($_SERVER["REQUEST_METHOD"] == "POST"){

    $name = $_POST['user_name'] ?? "Unknown";
    $email = $_POST['user_email'] ?? "no-reply@example.com";
    $message = $_POST['message'] ?? "";

    // Cinwaanka emailka
    $subject = "Dalab / Fariin Cusub";

    // Qoraalka emailka
    $body = "Magaca: $name\n";
    $body .= "Email: $email\n\n";
    $body .= "Fariin / Dalab:\n$message\n";

    // Headers
    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    // Dir email
    if(mail($to, $subject, $body, $headers)){
        echo "success";
    } else {
        echo "error";
    }

} else {
    echo "error";
}

?>
