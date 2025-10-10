<?php 
  require_once("action/programAction.php");
	
	$action = new programAction();
	$data = $action->execute();
	
	echo json_encode($data["result"]);