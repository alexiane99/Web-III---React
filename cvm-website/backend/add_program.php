<?php 
  require_once("action/programAction.php");
	
	$action = new add_program();
	$data = $action->execute();
	
	echo json_encode($data["result"]);