package com.fde.site.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

/**
 * 首页统计指标
 */
@Data
@TableName("fs_stat")
public class StatItem {

    @TableId(type = IdType.AUTO)
    private Long id;

    private String statLabel;
    private String statValue;
    private String statUnit;
    private Integer sortOrder;
}
