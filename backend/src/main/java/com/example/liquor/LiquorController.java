package com.example.liquor;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController //this is the REST controller.
@RequestMapping("/api")
@CrossOrigin(origins = {
    "http://localhost:3000",
    "https://liquorsearchfrontend-h4gyc4fsateyh6c3.canadacentral-01.azurewebsites.net"
})
public class LiquorController{
    private final LiquorDAO dao;
    private static final String ADMIN_PASSWORD = "666666";
    
    public LiquorController(LiquorDAO a){
        this.dao=a;
    }

    @GetMapping("/inventory")
    public List<Liquor> getInventory(){
        return dao.findAll(); //DAO will automatically try to search for all available mappings of our returned liquors from dbms.
    }

    @PostMapping("/admin/login")
    public ResponseEntity<?> adminLogin(@RequestBody Map<String, String> credentials) {
        String password = credentials.get("password");
        if (ADMIN_PASSWORD.equals(password)) {
            return ResponseEntity.ok(Map.of("success", true, "message", "Login successful"));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body(Map.of("success", false, "message", "Invalid password"));
    }

    @PostMapping("/admin/inventory")
    public ResponseEntity<?> addLiquor(@RequestBody Liquor liquor) {
        try {
            dao.insert(liquor);
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true, "message", "Product added successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("success", false, "message", "Error adding product: " + e.getMessage()));
        }
    }

    @PutMapping("/admin/inventory/{id}")
    public ResponseEntity<?> updateLiquor(@PathVariable int id, @RequestBody Liquor liquor) {
        try {
            liquor.setId(id);
            int rowsAffected = dao.update(liquor);
            if (rowsAffected > 0) {
                return ResponseEntity.ok(Map.of("success", true, "message", "Product updated successfully"));
            }
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("success", false, "message", "Product not found"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("success", false, "message", "Error updating product: " + e.getMessage()));
        }
    }

    @DeleteMapping("/admin/inventory/{id}")
    public ResponseEntity<?> deleteLiquor(@PathVariable int id) {
        try {
            int rowsAffected = dao.delete(id);
            if (rowsAffected > 0) {
                return ResponseEntity.ok(Map.of("success", true, "message", "Product deleted successfully"));
            }
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("success", false, "message", "Product not found"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("success", false, "message", "Error deleting product: " + e.getMessage()));
        }
    }

}