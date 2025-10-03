<?php
    
    class ProductDAO {

        public static function getProducts() {
            $items = [
				"Casquette",
				"Chandail",
				"Pantalon",
			];
			
			return $items;
        }

    }