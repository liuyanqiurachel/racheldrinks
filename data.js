// 饮品数据模型
const drinksData = {
    categories: [
        { id: 'all', name: '全部' },
        { id: 'matcha', name: '抹茶系列' },
        { id: 'special', name: '特调系列' },
        { id: 'latte', name: '拿铁系列' },
        { id: 'cold-brew', name: '冷萃系列' },
        { id: 'creative', name: '创意特饮' }
    ],
    
    drinks: [
        {
            id: 1,
            categoryId: 'matcha',
            title: '抹茶牛奶',
            subtitle: 'Matcha Milk',
            description: '3g日式抹茶粉与纯牛奶的完美融合，清新自然的茶香',
            price: 28,
            image: './images/1抹茶牛奶.png',
            hasTemperature: true,
            recipe: {
                hot: {
                    ingredients: [
                        '抹茶粉 (3g)',
                        '70°C 热水 (约 30ml)',
                        '纯牛奶 (约 200-250ml)'
                    ],
                    steps: [
                        '将3g抹茶粉用70°C的热水充分融化并打发（使用茶筅或打泡机）至无颗粒',
                        '将纯牛奶加热（可打发）',
                        '将牛奶倒入杯中，再缓慢倒入打发好的抹茶液'
                    ]
                },
                iced: {
                    ingredients: [
                        '抹茶粉 (3g)',
                        '70°C 热水 (约 30ml)',
                        '纯牛奶 (约 200-250ml)',
                        '冰块 (适量)'
                    ],
                    steps: [
                        '将3g抹茶粉用70°C的热水充分融化并打发（使用茶筅或打泡机）至无颗粒',
                        '杯中加满冰块',
                        '倒入纯牛奶',
                        '缓慢倒入打发好的抹茶液'
                    ]
                }
            }
        },
        {
            id: 2,
            categoryId: 'matcha',
            title: '咸抹茶奶盖',
            subtitle: 'Salty Matcha Milk Cap',
            description: '醇厚抹茶搭配海盐奶盖，咸甜交织的惊艳口感',
            price: 32,
            image: './images/2. 咸抹茶奶盖.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '抹茶粉 (3g)',
                        '70°C 热水 (约 30ml)',
                        '淡奶油 (50g)',
                        '玫瑰盐 (适量)',
                        '纯牛奶 (约 150ml)',
                        '冰块 (适量)'
                    ],
                    steps: [
                        '将3g抹茶粉用70°C热水融化并打发均匀备用',
                        '将淡奶油与玫瑰盐混合，打发至浓稠、可缓慢流动的状态',
                        '杯中加入冰块，倒入纯牛奶',
                        '缓慢倒入抹茶液',
                        '在饮品顶部铺上咸奶盖'
                    ]
                }
            }
        },
        {
            id: 3,
            categoryId: 'special',
            title: '鸳鸯拿铁',
            subtitle: 'Yuanyang Latte',
            description: '南非波士茶与咖啡的奇妙结合，茶香与咖啡香的双重享受',
            price: 35,
            image: './images/3. 鸳鸯拿铁.png',
            hasTemperature: true,
            recipe: {
                hot: {
                    ingredients: [
                        '南非波士茶 (Rooibos Tea) (8g)',
                        '咖啡粉 (8g)',
                        '牛奶 (约 200ml)'
                    ],
                    steps: [
                        '将南非波士茶和咖啡粉混合，使用意式咖啡机萃取一份浓缩液 (约 30-60ml)',
                        '将牛奶用蒸汽棒打发成热奶泡',
                        '将奶泡倒入杯中',
                        '倒入萃取好的咖啡茶液（可拉花）'
                    ]
                },
                iced: {
                    ingredients: [
                        '南非波士茶 (Rooibos Tea) (8g)',
                        '咖啡粉 (8g)',
                        '牛奶 (约 200ml)',
                        '冰块 (适量)'
                    ],
                    steps: [
                        '将南非波士茶和咖啡粉混合，使用意式咖啡机萃取一份浓缩液 (约 30-60ml)',
                        '杯中加入冰块和牛奶',
                        '倒入萃取好的咖啡茶液'
                    ]
                }
            }
        },
        {
            id: 4,
            categoryId: 'creative',
            title: '阿芙佳朵',
            subtitle: 'Affogato',
            description: '经典意式甜品，热浓缩咖啡与香草冰淇淋的完美邂逅',
            price: 38,
            image: './images/4-阿芙佳朵.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '香草冰淇淋球 (2 颗)',
                        '香草糖浆 (10g)',
                        '浓缩咖啡 (1 份 / 30ml)'
                    ],
                    steps: [
                        '将两颗冰淇淋球放入碗或杯中',
                        '在冰淇淋上淋上香草糖浆',
                        '立即淋上刚萃取的热浓缩咖啡'
                    ]
                }
            }
        },
        {
            id: 5,
            categoryId: 'special',
            title: '流沙美式椰子水',
            subtitle: 'Effervescent Coconut Americano',
            description: '绵密咖啡泡沫与清爽椰子水，如流沙般细腻的口感',
            price: 36,
            image: './images/5. 流沙美式椰子水.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '浓缩咖啡 (1 份 / 30ml)',
                        '糖 (8g)',
                        '椰子水 (约 200ml)',
                        '冰块 (适量)'
                    ],
                    steps: [
                        '将刚萃取的热浓缩咖啡液与8g糖混合',
                        '使用电动打泡机充分打发，直至形成绵密、浅色的泡沫',
                        '在杯中加入冰块，倒入椰子水（约8分满）',
                        '将打发好的咖啡泡沫液缓慢倒入椰子水中'
                    ]
                }
            }
        },
        {
            id: 6,
            categoryId: 'special',
            title: '小黄油美式',
            subtitle: 'Butter-flavor Americano',
            description: '独特的黄油风味牛乳搭配美式咖啡，香醇顺滑',
            price: 32,
            image: './images/6.小黄油美式.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '黄油风味牛乳 (90ml)',
                        '水 (90ml 或更多)',
                        '浓缩咖啡 (1-2 份 / 30-60ml)',
                        '冰块 (加满)'
                    ],
                    steps: [
                        '杯中加满冰块',
                        '依次加入黄油风味牛乳和水',
                        '最后缓慢淋上浓缩咖啡液'
                    ]
                }
            }
        },
        {
            id: 7,
            categoryId: 'latte',
            title: '小黄油拿铁',
            subtitle: 'Butter-flavor Latte',
            description: '黄油风味牛乳与纯牛奶的融合，带来丰富的层次感',
            price: 34,
            image: './images/7小黄油拿铁.png',
            hasTemperature: true,
            recipe: {
                hot: {
                    ingredients: [
                        '黄油风味牛乳 (90ml)',
                        '纯牛奶 (90ml 或更多)',
                        '浓缩咖啡 (1-2 份 / 30-60ml)'
                    ],
                    steps: [
                        '将黄油风味牛乳和纯牛奶混合',
                        '用蒸汽棒打发成热奶泡',
                        '将浓缩咖啡液倒入杯中',
                        '倒入打发好的混合奶（可拉花）'
                    ]
                },
                iced: {
                    ingredients: [
                        '黄油风味牛乳 (90ml)',
                        '纯牛奶 (90ml 或更多)',
                        '浓缩咖啡 (1-2 份 / 30-60ml)',
                        '冰块 (加满)'
                    ],
                    steps: [
                        '杯中加满冰块',
                        '依次倒入黄油风味牛乳和纯牛奶',
                        '最后淋上浓缩咖啡液'
                    ]
                }
            }
        },
        {
            id: 8,
            categoryId: 'cold-brew',
            title: '香草甜奶油冷萃',
            subtitle: 'Vanilla Sweet Cream Cold Brew',
            description: '顺滑冷萃咖啡搭配香草甜奶油，清爽不失醇厚',
            price: 38,
            image: './images/8-香草甜奶油冷萃.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '香草糖浆 (2 泵 / 15 ml)',
                        '冷萃咖啡 (加至 180 ml)',
                        '冷过滤水 (加至 360 ml)',
                        '冰块 (加至距杯口 ¾")',
                        '甜奶油 (顶部加少许)'
                    ],
                    steps: [
                        '在杯中按压2泵香草糖浆',
                        '倒入冷萃咖啡至 180 ml 刻度线',
                        '加入冷过滤水至 360 ml 刻度线',
                        '加入冰块至距杯口 ¾" 处',
                        '在顶部淋上少许甜奶油'
                    ]
                }
            }
        },
        {
            id: 9,
            categoryId: 'latte',
            title: '冰拿铁',
            subtitle: 'Iced Caffè Latte',
            description: '经典冰拿铁，双份浓缩与冷牛奶的完美比例',
            price: 30,
            image: './images/9.冰拿铁.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '浓缩咖啡 (2 份 / 60 ml)',
                        '冰的 2% 牛奶 (加至 360 ml)',
                        '冰块 (加至距杯口 ¼")'
                    ],
                    steps: [
                        '萃取2份浓缩咖啡至杯中',
                        '加入冰的 2% 牛奶至 360 ml 刻度线',
                        '加入冰块填满至距杯口 ¼" 处'
                    ]
                }
            }
        },
        {
            id: 10,
            categoryId: 'latte',
            title: '椰奶香草拿铁',
            subtitle: 'Coconutmilk Vanilla Latte',
            description: '椰奶的清甜搭配香草的浓郁，植物奶的温柔选择',
            price: 36,
            image: './images/10.椰奶香草拿铁.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '香草糖浆 (4 泵 / 30 ml)',
                        '浓缩咖啡 (2 份 / 60 ml)',
                        '蒸煮椰奶 (加至距杯口 ½")',
                        '椰奶沫 (顶部加 ½")'
                    ],
                    steps: [
                        '在杯中按压4泵香草糖浆',
                        '萃取2份浓缩咖啡',
                        '加入蒸煮椰奶至距杯口 ½" 处',
                        '在顶部铺上 ½" 的椰奶沫'
                    ]
                }
            }
        },
        {
            id: 11,
            categoryId: 'cold-brew',
            title: '海盐焦糖奶油冷萃',
            subtitle: 'Salted Caramel Cream Cold Brew',
            description: '咸甜交织的焦糖奶油与冷萃的碰撞，层次丰富',
            price: 40,
            image: './images/11.海盐焦糖奶油冷萃.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '焦糖糖浆 (2 泵 / 15 ml)',
                        '冷萃咖啡 (加至 180 ml)',
                        '冷过滤水 (加至 360 ml)',
                        '冰块 (加至距杯口 1")',
                        '海盐奶油冷奶盖 (顶部淋满)'
                    ],
                    steps: [
                        '在杯中按压2泵焦糖糖浆',
                        '倒入冷萃咖啡至 180 ml 刻度线，加水至 360 ml 刻度线',
                        '加入冰块至距杯口 1" 处',
                        '在顶部淋满海盐奶油冷奶盖',
                        '（奶盖制作：奶泡机中加入香草甜奶油至100ml线，加入2包盐(1g)，搅打）'
                    ]
                }
            }
        },
        {
            id: 12,
            categoryId: 'special',
            title: '冰摇浓缩咖啡',
            subtitle: 'Iced Shaken Espresso',
            description: '摇晃出的丝滑泡沫，三份浓缩的强劲口感',
            price: 36,
            image: './images/12.冰摇浓缩咖啡.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '浓缩咖啡 (3 份 / 90 ml)',
                        '经典糖浆 (2 泵 / 15 ml)',
                        '冰块 (中杯冰勺)',
                        '2% 牛奶 (或自选奶) (约 120 ml)'
                    ],
                    steps: [
                        '在雪克壶中加入经典糖浆和中杯大小的冰块',
                        '萃取3份浓缩咖啡，淋在冰块上',
                        '用力摇晃 10 次',
                        '将摇晃好的咖啡和冰块倒入杯中',
                        '在顶部加入约 120ml 牛奶'
                    ]
                }
            }
        },
        {
            id: 13,
            categoryId: 'special',
            title: '提拉米苏拿铁',
            subtitle: 'Tiramisu Latte',
            description: '意式经典甜品化身饮品，巧克力与可可的双重奏',
            price: 38,
            image: './images/13.提拉米苏拿铁.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '巧克力酱 (适量, 挂壁)',
                        '冰块 (¾ 杯)',
                        '巧克力酱 (15g, 淋冰块)',
                        '牛奶 (适量)',
                        '炼乳 (5g)',
                        '浓缩咖啡 (2 份 / 60ml)',
                        '奶盖 (25g 淡奶油打发)',
                        '可可粉 (顶部装饰)'
                    ],
                    steps: [
                        '将巧克力酱在杯子内壁挂圈',
                        '加入 ¾ 杯冰块',
                        '在冰块上再次挤入约15g巧克力酱',
                        '倒入牛奶至8分满，并混入5g炼乳',
                        '缓慢倒入2份浓缩咖啡液',
                        '在顶部铺上用25g淡奶油打发的奶盖',
                        '均匀洒上可可粉'
                    ]
                }
            }
        },
        {
            id: 14,
            categoryId: 'special',
            title: '海盐冰镇焦糖浓缩',
            subtitle: 'Salty Iced Shaken Caramel Espresso',
            description: '焦糖的甜美遇见海盐的咸香，摇出惊艳的口感',
            price: 36,
            image: './images/14-海盐冰镇焦糖浓缩.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '焦糖糖浆 (15g / 2 泵)',
                        '冰块 (满杯)',
                        '玫瑰盐 (少许)',
                        '浓缩咖啡 (2 份 / 60ml)',
                        '牛奶 (加至杯满)'
                    ],
                    steps: [
                        '在雪克壶中加入焦糖糖浆、少许玫瑰盐和满杯冰块',
                        '萃取2份浓缩咖啡，倒入雪克壶中',
                        '盖紧盖子，用力摇晃 10-15秒，直到产生绵密泡沫',
                        '将雪克壶中的所有内容物（含冰）倒入出品杯中',
                        '缓慢加入牛奶至杯满'
                    ]
                }
            }
        },
        {
            id: 15,
            categoryId: 'creative',
            title: '咸奶盖椰子水',
            subtitle: 'Salty Milk Cap Coconut Water',
            description: '清爽椰子水与绵密咸奶盖的完美平衡，零咖啡因的享受',
            price: 30,
            image: './images/15. 咸奶盖椰子水.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '椰子水 (适量)',
                        '冰块 (加至杯满)',
                        '咸奶盖 (50g 淡奶油打发)',
                        '厚椰乳 (少许, 可选)',
                        '抹茶粉 (顶部装饰)'
                    ],
                    steps: [
                        '在杯中加入冰块，倒入椰子水至8分满',
                        '（可选）加入少许厚椰乳增加风味',
                        '在顶部铺上用50g淡奶油（加少许盐）打发的咸奶盖',
                        '在奶盖上均匀洒上少许抹茶粉'
                    ]
                }
            }
        },
        {
            id: 16,
            categoryId: 'creative',
            title: '橙汁美式',
            subtitle: 'Orange Americano',
            description: 'NFC鲜橙汁与美式咖啡的惊喜组合，果香与咖啡香的碰撞',
            price: 34,
            image: './images/16-橙汁美式.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '浓缩咖啡 (2 份 / 60ml)',
                        'NFC 橙汁 (约 200ml)',
                        '冰块 (加满)',
                        '糖浆 (可选, 1 泵 / 7.5ml)'
                    ],
                    steps: [
                        '在 480ml 杯中加满冰块',
                        '倒入NFC橙汁至约7分满',
                        '（可选）加入糖浆',
                        '缓慢倒入2份浓缩咖啡液，制造分层效果'
                    ]
                }
            }
        },
        {
            id: 17,
            categoryId: 'special',
            title: '荔枝气泡美式',
            subtitle: 'Lychee Sparkling Americano',
            description: '清甜荔枝气泡水与浓郁咖啡的结合，气泡带来的惊喜口感',
            price: 34,
            image: './images/17. 荔枝气泡美式.png',
            hasTemperature: false,
            recipe: {
                iced: {
                    ingredients: [
                        '浓缩咖啡 (2 份 / 60ml)',
                        '荔枝气泡水 (约 200ml)',
                        '冰块 (加满)'
                    ],
                    steps: [
                        '在 480ml 杯中加满冰块',
                        '倒入荔枝气泡水（如山姆荔枝气泡水）至约8分满',
                        '缓慢倒入2份浓缩咖啡液'
                    ]
                }
            }
        }
    ]
};
