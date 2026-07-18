package com.belhadj.categoriesapi.controller;

import com.belhadj.categoriesapi.model.Product;
import com.belhadj.categoriesapi.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    @GetMapping("/subcategories/{subcategoryId}/products")
    public ResponseEntity<List<Product>> getBySubcategoryId(@PathVariable Long subcategoryId) {
        return ResponseEntity.ok(service.findBySubcategoryId(subcategoryId));
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @ExceptionHandler(jakarta.persistence.EntityNotFoundException.class)
    public ResponseEntity<String> handleNotFound(jakarta.persistence.EntityNotFoundException ex) {
        return ResponseEntity.status(404).body(ex.getMessage());
    }
}
