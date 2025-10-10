<?php
    require_once("action/CommonAction.php");
    require_once("action/DAO/programDAO.php");

    class programAction extends CommonAction {

        public function __construct() {
            parent::__construct(CommonAction::$VISIBILITY_PUBLIC);
        }

        protected function executeAction() {
            $result = programDAO::getProgram();
			
            return compact("result");
        }
    }