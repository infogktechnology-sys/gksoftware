<?php
// GKST Secure Configuration

// Start PHP session
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// MSG91 Authkey
define('MSG91_AUTHKEY', '588494A7MRDE4jky6af1b780P1');

// MSG91 Widget ID
define('MSG91_WIDGET_ID', '366b69695755353536363830');

// Website email
define('GKST_EMAIL', 'gksoftwaretechnologies@gmail.com');
?>