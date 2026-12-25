package com.fde.site.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

/**
 * 案例（按行业-细分行业-场景）
 */
@Data
@TableName("fs_case")
public class CaseItem {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 行业大类，如：化工新材料 */
    private String industry;
    /** 细分行业，如：氯碱化工 */
    private String subIndustry;
    /** 场景名称，如：离子膜电解实时监控大屏 */
    private String sceneName;
    /** 场景描述 */
    private String sceneDesc;
    /** 逗号分隔标签，如：生产大屏,数据采集 */
    private String tags;
    /** 是否点亮（1 点亮 / 0 未点亮） */
    private Integer isLit;
    private Integer sortOrder;
}
