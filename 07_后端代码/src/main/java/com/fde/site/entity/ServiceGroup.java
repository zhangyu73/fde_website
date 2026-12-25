package com.fde.site.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

/**
 * 服务分组（三大板块：大屏设计 / 工业物联网 / 场景升级）
 */
@Data
@TableName("fs_service_group")
public class ServiceGroup {

    @TableId(type = IdType.AUTO)
    private Long id;

    private String groupKey;
    private String groupName;
    private String groupIcon;
    private String groupSubtitle;
    private String groupDesc;
    private Integer sortOrder;
}
