<?php
include('config/default_lang.php');
include('config/default_config.php');

function app_lang($key) {
    global $data, $lang;
    $current_lang = $data['lang'];
    echo isset($lang[$current_lang][$key]) ? $lang[$current_lang][$key] : $key;
}
function app_data($key) {
    global $data;
    if (isset($data[$key])) {
        echo $data[$key];
    } else {
        echo '[' . $key . ']'; // Muestra la clave entre corchetes si no se encuentra
    }
}
function app_social_link($platform) {
    global $data;
    echo isset($data['social_links'][$platform]) ? $data['social_links'][$platform] : '#';
}

// Función de debug para verificar datos
function debug_data() {
    global $data;
    echo '<pre>';
    print_r($data);
    echo '</pre>';
}

