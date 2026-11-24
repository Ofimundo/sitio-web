<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $data = [
        "nombre" => $_POST["nombre"] ?? "",
        "rut" => $_POST["rut"] ?? "",
        "empresa" => $_POST["empresa"] ?? "",
        "telefono" => $_POST["telefono"] ?? "",
        "email" => $_POST["email"] ?? ""
    ];

    $ch = curl_init("https://stuedemann.cl/api/v1/landing/eventosofimundo");

    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "Content-Type: application/json"
    ]);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

    curl_close($ch);

    echo json_encode([
        "status" => $httpCode,
        "response" => json_decode($response, true)
    ]);
}