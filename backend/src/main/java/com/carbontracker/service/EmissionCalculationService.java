package com.carbontracker.service;

import com.carbontracker.model.Activity;
import com.carbontracker.model.EmissionFactor;
import com.carbontracker.repository.EmissionFactorRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class EmissionCalculationService {

    private final EmissionFactorRepository factorRepository;

    public EmissionCalculationService(EmissionFactorRepository factorRepository) {
        this.factorRepository = factorRepository;
    }

    public double calculateEmission(Activity activity) {
        Optional<EmissionFactor> maybe = factorRepository.findFirstByCategoryOrderByIdDesc(activity.getCategory());
        double factor = maybe.map(EmissionFactor::getFactor).orElse(0.0);
        return factor * activity.getAmount();
    }
}
