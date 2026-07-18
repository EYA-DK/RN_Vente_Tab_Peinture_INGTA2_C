package com.belhadj.categoriesapi.service;

import com.belhadj.categoriesapi.model.Product;
import com.belhadj.categoriesapi.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository repo;

    public ProductService(ProductRepository repo) {
        this.repo = repo;
    }

    @Transactional(readOnly = true)
    public List<Product> findBySubcategoryId(Long subcategoryId) {
        return repo.findBySubcategoryId(subcategoryId);
    }

    @Transactional(readOnly = true)
    public Product findById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new jakarta.persistence.EntityNotFoundException("Produit non trouve : " + id));
    }
}
