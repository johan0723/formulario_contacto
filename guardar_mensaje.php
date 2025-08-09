<?php
// Establecer conexión a la base de datos
$mysqli = new mysqli("localhost", "root", "nomelase123", "negocios_db");

// Verificar si hay errores en la conexión
if ($mysqli->connect_error) {
    die("Error de conexión: " . $mysqli->connect_error);
}

// Obtener datos enviados por el cliente en formato JSON
$data = json_decode(file_get_contents("php://input"), true);
$correo = $data['correo']; // Extraer el correo del cliente

// Preparar una consulta para verificar la fecha del último envío del correo
$query = $mysqli->prepare("SELECT fecha_envio FROM mensajes_contacto WHERE correo = ?");
$query->bind_param("s", $correo); 
$query->execute(); 
$query->bind_result($fecha_envio); 
$query->fetch(); 
$query->close(); 

// Obtener la fecha y hora actual
$current_time = new DateTime();
$can_send = true; // Inicializar la variable que determina si se puede enviar el mensaje

// Verificar si el correo ya ha enviado un mensaje anteriormente
if ($fecha_envio) {
    $fecha_envio_time = new DateTime($fecha_envio); // Convertir la fecha de envío a un objeto DateTime
    $interval = $current_time->diff($fecha_envio_time); // Calcular la diferencia de tiempo

    // Si la diferencia es menor a 24 horas, no se permite enviar otro mensaje
    if ($interval->h < 24) {
        $can_send = false;
    }
}

// Si se permite enviar el mensaje
if ($can_send) {
    // Preparar una consulta para insertar o actualizar el mensaje en la base de datos
    $query = $mysqli->prepare("INSERT INTO mensajes_contacto (nombre, correo, telefono, mensaje, fecha_envio) VALUES (?, ?, ?, ?, NOW()) ON DUPLICATE KEY UPDATE mensaje = VALUES(mensaje), fecha_envio = NOW()");
    $query->bind_param("ssss", $data['nombre'], $correo, $data['telefono'], $data['mensaje']); 
    $query->execute(); 
    $query->close(); 

    // Enviar una respuesta de éxito al cliente
    echo json_encode(["status" => "success", "message" => "Mensaje enviado correctamente."]);
} else {
    // Enviar una respuesta de error al cliente si no se puede enviar el mensaje
    echo json_encode(["status" => "error", "message" => "Solo puedes enviar un mensaje cada 24 horas."]);
}

// Cerrar la conexión a la base de datos
$mysqli->close();
?>