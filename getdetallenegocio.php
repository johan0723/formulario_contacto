<?php
@ini_set("display_errors", "1");
require_once("../../../../include/dbcommon.php");
header("Access-Control-Allow-Origin: *"); // Permitir todos los orígenes
header("Content-Type: application/json"); // Establecer tipo de contenido

// Obtener los datos de la solicitud
$data = json_decode(file_get_contents('php://input'), true);

$id_negocio = isset($data['id']) ? "'" . $data['id'] . "'" : 'NULL';


$query = "select * from tienda where id_negocio = $id_negocio";
$result = DB::Query($query);
$response = array();

if ($result) {
    $tiendas = array();
    while ($row = $result->fetchAssoc()) {
        $response[] = $row;
    }
}

// Devolver la respuesta al cliente
echo json_encode($response);
