package com.ecommerce.modules.content.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.modules.content.dto.response.SeoMetadataResponse;
import com.ecommerce.modules.content.service.ContentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/content/seo")
@RequiredArgsConstructor
public class SeoController {
    private final ContentService contentService;

    @GetMapping("/{type}/{id}")
    public ResponseEntity<ApiResponse<SeoMetadataResponse>> getSeoMetadata(
            @PathVariable String type, 
            @PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(contentService.getSeoMetadata(type.toUpperCase(), id)));
    }
}
