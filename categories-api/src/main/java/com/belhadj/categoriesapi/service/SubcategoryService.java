package com.belhadj.categoriesapi.service;

import com.belhadj.categoriesapi.model.Subcategory;
import com.belhadj.categoriesapi.repository.SubcategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SubcategoryService {

    private final SubcategoryRepository repo;

    public SubcategoryService(SubcategoryRepository repo) {
        this.repo = repo;
    }

    @Transactional(readOnly = true)
    public List<Subcategory> findByCategoryId(Long categoryId) {
        return repo.findByCategoryId(categoryId);
    }

    @Transactional(readOnly = true)
    public Subcategory findById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new jakarta.persistence.EntityNotFoundException("Sous-categorie non trouvee : " + id));
    }
}
