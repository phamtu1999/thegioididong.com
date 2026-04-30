package com.ecommerce.modules.media.controller;

import com.ecommerce.common.response.ApiResponse;
import com.ecommerce.common.service.FileUploadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/media")
@RequiredArgsConstructor
public class MediaController {

    private final FileUploadService fileUploadService;

    @PostMapping("/upload")
    public ResponseEntity<ApiResponse<String>> uploadImage(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "folder", defaultValue = "products") String folder) {
        
        String url = fileUploadService.uploadFile(file, folder);
        return ResponseEntity.ok(ApiResponse.success(url, "Image uploaded successfully"));
    }
}
