package com.fde.site.service;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.fde.site.entity.CaseItem;
import com.fde.site.entity.ServiceGroup;
import com.fde.site.entity.ServiceItem;
import com.fde.site.entity.StatItem;
import com.fde.site.mapper.CaseItemMapper;
import com.fde.site.mapper.ServiceGroupMapper;
import com.fde.site.mapper.ServiceItemMapper;
import com.fde.site.mapper.StatItemMapper;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 内容聚合服务：服务板块 / 案例 / 行业目录 / 统计 / 个人档案。
 * 数据库未就绪时返回空集合，保证接口不抛异常。
 */
@Slf4j
@Service
public class ContentService {

    @Resource
    private ServiceGroupMapper groupMapper;
    @Resource
    private ServiceItemMapper itemMapper;
    @Resource
    private CaseItemMapper caseMapper;
    @Resource
    private StatItemMapper statMapper;

    /**
     * 三大服务板块（含各自子项）
     */
    public List<Map<String, Object>> listServices() {
        List<Map<String, Object>> result = new ArrayList<>();
        try {
            List<ServiceGroup> groups = groupMapper.selectList(
                    new QueryWrapper<ServiceGroup>().orderByAsc("sort_order"));
            List<ServiceItem> items = itemMapper.selectList(
                    new QueryWrapper<ServiceItem>().orderByAsc("sort_order"));
            Map<String, List<ServiceItem>> itemMap = items.stream()
                    .collect(Collectors.groupingBy(ServiceItem::getGroupKey));
            for (ServiceGroup g : groups) {
                Map<String, Object> m = new LinkedHashMap<>();
                m.put("groupKey", g.getGroupKey());
                m.put("groupName", g.getGroupName());
                m.put("groupIcon", g.getGroupIcon());
                m.put("groupSubtitle", g.getGroupSubtitle());
                m.put("groupDesc", g.getGroupDesc());
                m.put("items", itemMap.getOrDefault(g.getGroupKey(), new ArrayList<>()));
                result.add(m);
            }
        } catch (Exception e) {
            log.warn("读取服务板块失败（数据库可能未初始化）：{}", e.getMessage());
        }
        return result;
    }

    /**
     * 案例列表，可按行业过滤
     */
    public List<CaseItem> listCases(String industry) {
        try {
            QueryWrapper<CaseItem> qw = new QueryWrapper<>();
            if (industry != null && !industry.isBlank()) {
                qw.eq("industry", industry);
            }
            qw.orderByAsc("sort_order");
            return caseMapper.selectList(qw);
        } catch (Exception e) {
            log.warn("读取案例失败：{}", e.getMessage());
            return new ArrayList<>();
        }
    }

    /**
     * 行业目录：行业大类 -> 细分行业列表 + 案例数
     */
    public List<Map<String, Object>> listIndustries() {
        List<Map<String, Object>> result = new ArrayList<>();
        try {
            List<CaseItem> all = caseMapper.selectList(
                    new QueryWrapper<CaseItem>().orderByAsc("sort_order"));
            Map<String, LinkedHashSet<String>> byIndustry = new LinkedHashMap<>();
            Map<String, Integer> countMap = new LinkedHashMap<>();
            for (CaseItem c : all) {
                byIndustry.computeIfAbsent(c.getIndustry(), k -> new LinkedHashSet<>())
                        .add(c.getSubIndustry());
                countMap.merge(c.getIndustry(), 1, Integer::sum);
            }
            for (Map.Entry<String, LinkedHashSet<String>> e : byIndustry.entrySet()) {
                Map<String, Object> m = new LinkedHashMap<>();
                m.put("industry", e.getKey());
                m.put("subIndustries", new ArrayList<>(e.getValue()));
                m.put("caseCount", countMap.getOrDefault(e.getKey(), 0));
                result.add(m);
            }
        } catch (Exception e) {
            log.warn("读取行业目录失败：{}", e.getMessage());
        }
        return result;
    }

    /**
     * 首页统计指标
     */
    public List<StatItem> listStats() {
        try {
            return statMapper.selectList(new QueryWrapper<StatItem>().orderByAsc("sort_order"));
        } catch (Exception e) {
            log.warn("读取统计指标失败：{}", e.getMessage());
            return new ArrayList<>();
        }
    }

    /**
     * 个人 / 品牌档案（含 FDE 五阶段服务链路）
     */
    public Map<String, Object> getProfile() {
        Map<String, Object> p = new LinkedHashMap<>();
        p.put("brand", "FDE 交付服务");
        p.put("title", "面向制造业的一站式数字化交付");
        p.put("slogan", "从调研到运维，让每一套系统真正落地");
        p.put("intro", "专注 FDE（Forward Deployed Engineer）企业服务：以交付结果为导向，深入客户现场，"
                + "覆盖需求调研、方案规划、系统开发、上线部署、持续运维的完整链路，"
                + "为大屏可视化、工业物联网、场景化升级提供端到端的落地能力。");

        List<Map<String, Object>> stages = new ArrayList<>();
        stages.add(stage("调研", "需求调研", "深入现场梳理业务流程、数据现状与痛点，形成可落地的需求基线。"));
        stages.add(stage("规划", "方案规划", "输出系统架构、数据模型与实施路线图，明确边界与交付里程碑。"));
        stages.add(stage("开发", "系统开发", "前后端一体化开发，高保真设计先行，代码规范与接口文档同步沉淀。"));
        stages.add(stage("部署", "上线部署", "容器化部署、数据迁移、灰度验证，确保平稳切换与业务连续性。"));
        stages.add(stage("运维", "持续运维", "监控告警、性能优化、版本迭代，长期陪伴业务持续升级。"));
        p.put("stages", stages);

        Map<String, Object> contact = new LinkedHashMap<>();
        contact.put("email", "fde@example.com");
        contact.put("phone", "138-0000-0000");
        contact.put("wechat", "FDE_Delivery");
        contact.put("location", "中国 · 华东");
        p.put("contact", contact);
        return p;
    }

    private Map<String, Object> stage(String key, String name, String desc) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("key", key);
        m.put("name", name);
        m.put("desc", desc);
        return m;
    }
}
