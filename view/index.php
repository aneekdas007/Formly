<?php
$formSlug = isset($_GET['form']) ? htmlspecialchars($_GET['form'], ENT_QUOTES, 'UTF-8') : '';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formly</title>
    <link rel="stylesheet" href="../create/style.css">
</head>
<body>
<header class="topBar"><a class="brand" href="../">Formly</a><span class="topNote">Form response</span></header>
<main id="respondentMain">
    <section class="sections titleSec">
        <h1 id="formTitle">Loading form...</h1>
        <p id="formDescription"></p>
    </section>
    <form id="responseForm"></form>
    <section class="sections hidden" id="resultArea"></section>
</main>
<div id="messageBox" class="modal hidden" role="dialog" aria-modal="true" aria-labelledby="messageTitle">
    <div class="modalContent messageContent"><h2 id="messageTitle">Something needs attention</h2><p id="messageText"></p><div class="actionRow"><button type="button" class="btn primaryBtn" id="messageClose">OK</button></div></div>
</div>
<script>var formSlug = <?php echo json_encode($formSlug); ?>;</script>
<script src="main.js"></script>
</body>
</html>
