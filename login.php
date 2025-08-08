<?php
session_start();
include('db_connection.php'); // Assuming you have a database connection

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];
    $password = $_POST['password'];

    // Query to check if the user exists
    $sql = "SELECT * FROM users WHERE email = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $user = $result->fetch_assoc();
        // Verify the password
        if (password_verify($password, $user['password'])) {
            // Password is correct, redirect to add event page
            $_SESSION['user_id'] = $user['id'];
            header("Location: add-event.html");
            exit();
        } else {
            // Password is incorrect
            echo "<script>alert('Incorrect password. Please try again.');</script>";
        }
    } else {
        // User not found, redirect to signup page
        echo "<script>alert('User not found. Please register first.'); window.location.href = 'signup.html';</script>";
    }
}
?>
