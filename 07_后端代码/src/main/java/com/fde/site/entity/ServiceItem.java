package com.fde.site.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

/**
 * 服务子项（如：生产大屏、数据采集、设计环节 等）
 */
@Data
@TableName("fs_service_item")
public class ServiceItem {

    @TableId(type = IdType.AUTO)
    private Long id;

    private String groupKey;
    private String itemName;
    private String itemDesc;
    private String itemIcon;
    /** 逗号分隔的功能标签 */
    private String tags;
    private Integer sortOrder;
}
