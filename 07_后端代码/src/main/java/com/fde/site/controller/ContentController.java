package com.fde.site.controller;

import com.fde.site.common.Result;
import com.fde.site.entity.CaseItem;
import com.fde.site.entity.StatItem;
import com.fde.site.service.ContentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * 内容接口：服务板块 / 案例 / 行业目录 / 统计 / 个人档案
 */
@Tag(name = "内容接口")
@RestController
@RequestMapping("/api")
public class ContentController {

    @Resource
    private ContentService contentService;

    @Operation(summary = "三大服务板块（含子项）")
    @GetMapping("/services")
    public Result<List<Map<String, Object>>> services() {
        return Result.ok(contentService.listServices());
    }

    @Operation(summary = "案例列表，可按行业过滤")
    @GetMapping("/cases")
    public Result<List<CaseItem>> cases(@RequestParam(required = false) String industry) {
        return Result.ok(contentService.listCases(industry));
    }

    @Operation(summary = "行业目录（行业大类 -> 细分行业）")
    @GetMapping("/cases/industries")
    public Result<List<Map<String, Object>>> industries() {
        return Result.ok(contentService.listIndustries());
    }

    @Operation(summary = "首页统计指标")
    @GetMapping("/stats")
    public Result<List<StatItem>> stats() {
        return Result.ok(contentService.listStats());
    }

    @Operation(summary = "个人 / 品牌档案（含 FDE 五阶段链路）")
    @GetMapping("/profile")
    public Result<Map<String, Object>> profile() {
        return Result.ok(contentService.getProfile());
    }
}
