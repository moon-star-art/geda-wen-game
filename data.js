window.GAME_DATA = {
  title: "疙瘩瘟",
  subtitle: "三人视角 · 明末大鼠疫",
  note: "崇祯年间，华北连年旱蝗，饥荒之后，一场大鼠疫横扫城乡。\n\n你将依次走入三个人的命途：一个走出旧医书的郎中，一个城破之际的百姓，一个守着孤城的武官。\n\n每一条线都不止一种走法，有的路短，有的路长；不同的走法，可能通向同一个结局。",
  bg: "assets/cover.jpg",
  characters: [
    {
      id: "doctor",
      name: "民间医者",
      line: "郎中线",
      cover: "assets/doctor-cover.jpg",
      perspective: "我见过无数人服药无效，传统伤寒药方治不了疙瘩瘟。我要走出旧医书，去疫区观察病症，寻找新治法。我能救一个是一个。",
      blindspot: "他始终不知道，鼠疫由老鼠、跳蚤传播。他只能观察病症，无法彻底阻断瘟疫；就算救活一部分人，也挡不住饥荒与流民带来的大规模扩散。",
      start: "d_intro1",
      scenes: {
        d_intro1: {
          background: "assets/doctor-d_intro1.jpg",
          text: `崇祯十四年，北方先旱后蝗，田地龟裂，饿殍遍野。

你是个民间郎中，背着半旧药箱，从乡下往京城的方向走。一路上，你见过易子而食的村子，也见过路边成片倒毙的死人——他们死后，身上常带着青紫色的瘀斑。

入秋以后，一种怪病，开始跟着饥荒一起蔓延。`,
          next: "d_intro2"
        },
        d_intro2: {
          background: "assets/doctor-d_intro2.jpg",
          text: `城郊一间破医馆里，抬进来一个汉子：腋下、股间鼓起硬块，高热谵妄，皮肤泛起青紫。

你按祖传伤寒方抓了麻黄、桂枝。家属煎服三日，热不退，疙瘩反而更硬。那汉子昨夜断了气，今晨已被草席裹走。

门外，邻居压低声音说：这样的病，城里已经死了十几户。你翻遍祖上传下的医书，没有一处写着它。`,
          next: "d_n1"
        },
        d_n1: {
          background: "assets/doctor-d_n1.jpg",
          text: `药柜前，你站了很久。门外叩门声一声比一声急。

医者仁心，可你也只有一条命。`,
          choices: [
            { text: "关上门，先去想清楚：这到底是什么病。", reply: "你合上药方，拿起一本空白的册子。", next: "d_obs1" },
            { text: "不管三七二十一，先把能用的药都试一遍。", reply: "你挽起袖子，打开了药柜。", next: "d_heal1" },
            { text: "先把门闩上。保住自己，才谈得上救人。", reply: "门闩落下的声音，比更声还响。", next: "d_flee1" }
          ]
        },
        d_obs1: {
          background: "assets/doctor-d_obs1.jpg",
          text: `你翻过荒坡，进了城外的村子。

村口无人，家家门上的白纸都旧了。你看见墙角躺着几只死老鼠，成群地、整齐地死着，毛色还算齐整。

你在心里记了一笔，却说不清这意味着什么。`,
          next: "d_obs2"
        },
        d_obs2: {
          background: "assets/doctor-d_obs2.jpg",
          text: `你在一间空屋里守着一个病人，从头看到尾。

发热、寒战、腋下鼓硬，几日之内青紫遍身，然后死去。几十个人，都是同一个路数。

你忽然明白：这不是伤寒。风寒是随天气走的，可这病，是随人走的。`,
          next: "d_obs3"
        },
        d_obs3: {
          background: "assets/doctor-d_obs3.jpg",
          text: `你在册子上写下一行字：「此非伤寒，乃天地间别有一种戾气。」

你写下了「戾气」两个字，却说不清它是什么、又从何而来。

灯下，你自己的额头，也开始发烫。`,
          next: "d_obs_choice"
        },
        d_obs_choice: {
          background: "assets/doctor-d_obs_choice.jpg",
          text: `你手里，握着刚写了几页的册子。`,
          choices: [
            { text: "既然看不清它的真面目，就把它一笔一笔记下来，留给后来人。", reply: "你把册子按在胸口，那里面有几十条人命。", next: "d_final_obs" },
            { text: "光记有什么用？回城去，能救一个是一个。", reply: "你把册子塞进行囊，转身往城里跑。", next: "d_final_heal" },
            { text: "这病怕是沾着就死。趁还走得动，往没人的地方去。", reply: "你几乎是逃出村子的。身后的空屋，一盏灯也没有。", next: "d_final_gone" }
          ]
        },
        d_heal1: {
          background: "assets/doctor-d_heal1.jpg",
          text: `你回到城里，背着药箱，挨家挨户地敲门。

隔着门缝，有人认出你，喊一声「大夫」。你应了，脚步没停。

城里的哭声一天比一天密。药铺只留一道门缝，药价一天三涨；肯让你进门的人家，越来越少。`,
          next: "d_heal_choice"
        },
        d_heal_choice: {
          background: "assets/doctor-d_heal_choice.jpg",
          text: `你从早跑到晚，自己也发起热来。夜里摸到腋下的硬块，你苦笑着想：这一回，怕是轮到自己了。`,
          choices: [
            { text: "撑着起来，把最后几副药送出去，哪怕倒在半路。", reply: "你把药揣进怀里，推门走进了夜色。", next: "d_final_heal" },
            { text: "边救边把这病例记下来——总得有人记住它。", reply: "药箱里，药和册子，你两样都带着。", next: "d_final_obs" },
            { text: "撑不住了。先找个地方躲一躲，活下去要紧。", reply: "你收起了药箱。这个念头一冒出来，你自己都吓了一跳。", next: "d_final_gone" }
          ]
        },
        d_flee1: {
          background: "assets/doctor-d_flee1.jpg",
          text: `你收拾行囊出了城。官道上，流民与你反向而行，一张张脸都朝着城里去——他们听说，京城里有粥棚。

你只管低头赶路。可走着走着，路边倒下的人，越来越多。`,
          next: "d_flee2"
        },
        d_flee2: {
          background: "assets/doctor-d_flee2.jpg",
          text: `一个妇人拽住你的衣角。她怀里的孩子在抽搐，腋下也鼓起一块，她叫了你一声「大夫」，声音很轻。

你背上的药箱，忽然变得很重。`,
          next: "d_flee_choice"
        },
        d_flee_choice: {
          background: "assets/doctor-d_flee_choice.jpg",
          text: `你可以继续走，也可以蹲下去。`,
          choices: [
            { text: "不回头。走回乡下老宅，关起门来。", reply: "老宅很静。你告诉自己，这就是你要的日子。", next: "d_final_gone" },
            { text: "蹲下去，先看看这孩子。", reply: "你放下行囊。这一次，你没走。", next: "d_final_heal" },
            { text: "你盯着那孩子腋下的疙瘩，手指发痒——你想把它记下来。", reply: "你到底还是掏出了那本空册子。", next: "d_final_obs" }
          ]
        },
        d_final_obs: {
          background: "assets/doctor-d_final_obs.jpg",
          text: `疫势已经不可收拾。你住进一间废弃的道观，白天采药，夜里整理册子。

纸页越写越厚，窗外的哭声却越来越疏——不是好了，是活着的人，少了。

你自己的低热，一直没退。`,
          next: "d_final_obs_choice"
        },
        d_final_obs_choice: {
          background: "assets/doctor-d_final_obs_choice.jpg",
          text: `册子，写到了最后几页。`,
          choices: [
            { text: "强撑着写下去，把病状连自己的一并记完，直到握不住笔。", reply: "你想，哪怕只让后世有人看懂它，也值了。", next: "e_book" },
            { text: "要弄清它从哪来：剖开一具疫死的尸身，甚至拿自己做最后的试验。", reply: "你知道这是拿命换答案。你还是伸出了手。", next: "e_autopsy" },
            { text: "写累了。把册子托付给可信的同行，自己抽身离开。", reply: "你把册子按在他手里，叮嘱了几句，转身走了。", next: "e_teach" }
          ]
        },
        d_final_heal: {
          background: "assets/doctor-d_final_heal.jpg",
          text: `你从早跑到晚，药箱空了一次又一次。

街上的人越来越少，肯开门的人也越来越少。到最后，你敲开的门里，多半只剩死人。

终于，你自己也倒在了路边的墙根下。`,
          next: "d_final_heal_choice"
        },
        d_final_heal_choice: {
          background: "assets/doctor-d_final_heal_choice.jpg",
          text: `夜色很深，你还能再做一个选择。`,
          choices: [
            { text: "撑着起身，把最后几副药送出去，哪怕倒在半路。", reply: "你把药揣进怀里，推门走进了夜色。", next: "e_heal_die", health: "critical" },
            { text: "先停下来，把这口气吊住——烧退了，再上街救人。", reply: "你靠在墙根下，昏睡了整整一日。醒来时，额头竟真的不烫了。", next: "d_final_heal_recover", health: "recovered" },
            { text: "停下来养病。把医术一点点教给还愿意学的年轻人。", reply: "你躺在床上，一句一句地教。年轻人一边听，一边掉泪。", next: "e_teach", health: "stable" }
          ]
        },
        d_final_heal_recover: {
          background: "assets/doctor-d_final_heal_choice.jpg",
          text: `烧退后，你没有死。

你重新背起药箱，走上街。这一次，你不再问自己这病到底从何而来——你只是一个一个地救，一个一个地看。

有人认出了你，喊一声「活神仙」。你没应，你知道自己不是。你只是比别人多撑了一口气。`,
          choices: [
            { text: "就这样一直救下去，直到救不动为止。", reply: "你的名声传了开去。可你到死，也没弄清病从何来。", next: "e_heal_fame" },
            { text: "一边救，一边把这一路所见补进那本册子。", reply: "药箱里，药和册子，你两样都带着。", next: "e_book" }
          ]
        },
        d_final_gone: {
          background: "assets/doctor-d_final_gone.jpg",
          text: `你已经离开了疫区。官道上，流民与你反向而行。

你走得很远，可那些疙瘩、那些哭声，还是夜夜追到梦里。你梦见村口整齐死去的老鼠，梦见妇人怀里抽搐的孩子。`,
          next: "d_final_gone_choice"
        },
        d_final_gone_choice: {
          background: "assets/doctor-d_final_gone_choice.jpg",
          text: `老宅的灯，还亮着。`,
          choices: [
            { text: "就这样走远，绝口不提瘟疫，安稳地老死乡间。", reply: "你把这段日子封进心里，从此不提。", next: "e_hermit" },
            { text: "把一路所见，讲给沿途的郎中们听，哪怕只是口耳相传。", reply: "几个人围着你，把你说的记在纸上。你想，总算没白看。", next: "e_teach" },
            { text: "越想越坐不住。重新背起药箱，往疫区折回去。", reply: "这一回，你是自己走回去的。", next: "e_heal_die" }
          ]
        }
      },
      endings: {
        e_book: {
          title: "著书存道结局",
          background: "assets/doctor-ending-e_book.jpg",
          text: `你冒着持续感染的风险，把瘟疫的病症、传变与用药得失，一字一句记了下来，写成一卷医论，留给后世。

可就在你眼前，这场大疫依旧无人能止。你至死都不知道病从何而来，只隐约觉得：它不该只靠人来治。

多年以后，有人照着你的册子认出了这种病。那已是另一个时代了。`
        },
        e_autopsy: {
          title: "以身试病结局",
          background: "assets/doctor-ending-e_autopsy.jpg",
          text: `为了弄清病从何而来，你剖开疫死者溃烂的身子，又拿自己做了最后的试验。

你没有找到答案——不知道病藏在老鼠与跳蚤身上。可你记下的那些症状，写得比谁都准。

你倒在了灯下，手边是刚写的一行字：「疙瘩先起于腋、于股……」`
        },
        e_hermit: {
          title: "避祸归隐结局",
          background: "assets/doctor-ending-e_hermit.jpg",
          text: `你亲眼看过太多人死去，终于明白，凭一人一册，终究敌不过天灾。

你选择离开疫区，隐入山林。你活了下来，日子久了，连那场大疫的哭声都渐渐远了。

只是夜深人静时，你还会想起那间空屋里，独自死去的病人。`
        },
        e_heal_die: {
          title: "尽力施救结局",
          background: "assets/doctor-ending-e_heal_die.jpg",
          text: `你在街巷间不停奔走，救下了一个又一个人。有人因此多活过了那个冬天。

可你自己也染上了疫病。在一次出诊的路上，你倒下了，手里还攥着没来得及送出的药。

你没能阻断瘟疫，却让一些人在死前，见过一双肯伸手的手。`
        },
        e_teach: {
          title: "传道留方结局",
          background: "assets/doctor-ending-e_teach.jpg",
          text: `你知道自己撑不到最后，便把一路所学，倾囊教给愿意接手的年轻人。

你没能亲眼看见这场疫的尽头，也没有留下一张能用的方子。

可你留下的那点东西，后来救过许多人——虽然谁都说不清，是他们救的，还是你没写完的册子救的。`
        },
        e_heal_fame: {
          title: "济世名医结局",
          background: "assets/doctor-ending-e_heal_fame.jpg",
          text: `你侥幸退了烧，从此在疫区里名声大噪。越来越多的人来找你，你也确实救下了不少性命。

可你到死都没弄明白，这场病究竟从何而来。你只能一遍遍地救，一遍遍地看它复发。

你成了一个好郎中，却始终没能成为一个找到答案的人。`
        }
      }
    },

    {
      id: "citizen",
      name: "京城百姓",
      line: "百姓线",
      cover: "assets/citizen-cover.jpg",
      perspective: "邻里接连暴死，家中亲人开始发热起疙瘩。我要抉择：留在城里等死，还是跟随流民逃出去？",
      blindspot: "逃亡的流民，本身就是瘟疫的载体。出逃，有可能把疫病带到别处；留下，一家人可能尽数死在城内。",
      start: "c_intro1",
      scenes: {
        c_intro1: {
          background: "assets/citizen-c_intro1.jpg",
          text: `崇祯十七年春，京城。

你已经很久没吃过一顿饱饭了。粮价翻了十倍，城外来的流民挤满了街巷，官府的粥棚前，每天都有人倒下。

先是老鼠。你亲眼看见，院里的老鼠大白天跑出来，走几步就翻倒，死了。你没多想。`,
          next: "c_intro2"
        },
        c_intro2: {
          background: "assets/citizen-c_intro2.jpg",
          text: `然后是人。

巷子里的更声，一夜响了七回。天亮时你才知道：对门的张屠户、隔壁卖菜的王婆，都没了。

回到家，你看见老母亲正用湿布给妹妹擦额头——妹妹腋下，也鼓起一个硬疙瘩，烫得吓人。`,
          next: "c_n1"
        },
        c_n1: {
          background: "assets/citizen-c_n1.jpg",
          text: `城里的风声越来越紧，说官府要封城了。街口已经有人在往南边跑。`,
          choices: [
            { text: "留在家里，把门闩死，陪着发热的妹妹。", reply: "门闩落下的声音，比更声还响。你在床边坐下，一步也没离开。", next: "c_stay1" },
            { text: "趁城门还开，劝全家出城，能走多远走多远。", reply: "母亲不肯走，你几乎是半拖半劝，才把一家人拢到一处。", next: "c_flee1" },
            { text: "让母亲守着妹妹，自己先出门，去寻药、寻粮、寻一条活路。", reply: "你出门时，妹妹在背后喊了一声。你不敢回头。", next: "c_split1" }
          ]
        },
        c_stay1: {
          background: "assets/citizen-c_stay1.jpg",
          text: `妹妹烧得越来越重。你四处求药，药铺都关了门，仅剩的几家，一剂药要半年的工钱。

母亲把陪嫁的银簪子塞给你。你攥着它，跑遍了半条街。`,
          next: "c_stay2"
        },
        c_stay2: {
          background: "assets/citizen-c_stay2.jpg",
          text: `城门那边传话来：今夜子时落锁，此后封城，进出不得。

院墙外，邻居一家正往板车上搬行李，孩子哭，大人催，乱成一团。`,
          next: "c_stay_choice"
        },
        c_stay_choice: {
          background: "assets/citizen-c_stay_choice.jpg",
          text: `院门开着。你站在门槛上。`,
          choices: [
            { text: "不走。妹妹这样挪不动，一家人死也要死在一处。", reply: "你把最后一碗药喂给妹妹，关紧了门窗。", next: "c_final_stay" },
            { text: "忽然改了主意，寻一块板车，推着妹妹赶在落锁前出城。", reply: "车轮碾过石板，妹妹在颠簸里哼了一声。你推得更快了。", next: "c_final_flee" },
            { text: "让家人守着屋子，自己出城，去寻能救命的药和粮。", reply: "你只带了一个包袱。这是你能想到的最后一条路。", next: "c_final_split" }
          ]
        },
        c_flee1: {
          background: "assets/citizen-c_flee1.jpg",
          text: `你推着板车，挤在出城的人潮里。官道上，流民一眼望不到头，像一条黑色的河。

走着走着，就有人倒下去，被后面的人踩进泥里。没人停，也没人敢停。`,
          next: "c_flee2"
        },
        c_flee2: {
          background: "assets/citizen-c_flee2.jpg",
          text: `你身边的母亲开始咳嗽。你摸自己的额头，也烫。

前头传来消息：前面那座城也要封了，只放进、不放出。人群顿时乱了起来。`,
          next: "c_flee_choice"
        },
        c_flee_choice: {
          background: "assets/citizen-c_flee_choice.jpg",
          text: `你必须拿个主意。`,
          choices: [
            { text: "顾不上旁人，咬着牙，带家人往南逃，能走多远走多远。", reply: "你扶着母亲，母亲扶着妹妹。一家人的脚印在泥地里拖得很长。", next: "c_final_flee" },
            { text: "母亲走不动了。掉头，回城去。", reply: "你停下脚步，回头望了望来时的路。", next: "c_final_stay" },
            { text: "与其拖家带口等死，自己先走，去前头探出路。", reply: "你回头看了家人一眼，然后转身，混进了更快的人流。", next: "c_final_split" }
          ]
        },
        c_split1: {
          background: "assets/citizen-c_split1.jpg",
          text: `你独自出了城，心里盘算着：在外头安顿好了，再回来接家人。

可没走多远，你就看见路边一个个倒下的病人，和自己家里的妹妹，一模一样。你脚下发沉。`,
          next: "c_split_choice"
        },
        c_split_choice: {
          background: "assets/citizen-c_split_choice.jpg",
          text: `前方是一条岔路。`,
          choices: [
            { text: "继续走，去城外投奔一门远亲，先找个落脚处。", reply: "你记住了来时的路，想着总有一天要回来。", next: "c_final_split" },
            { text: "越想越放不下，掉头，往城的方向走回去。", reply: "你走得比出城时快得多。", next: "c_final_stay" },
            { text: "一路往前，投进下一座城的流民里，把家人留在身后。", reply: "你几乎是跑着离开的。", next: "c_final_flee" }
          ]
        },
        c_final_stay: {
          background: "assets/citizen-c_final_stay.jpg",
          text: `城封了。米价一天三涨，能吃的都吃尽了：树皮、草根、观音土。

妹妹没能熬过去。没过几日，母亲也病倒了。你坐在门槛上，听着城里一阵阵的哭声，分不清是哪一家的。

城外，起义军的号角，隐隐约约，越来越近。`,
          next: "c_final_stay_choice"
        },
        c_final_stay_choice: {
          background: "assets/citizen-c_final_stay_choice.jpg",
          text: `你已经没有多少力气了。`,
          choices: [
            { text: "哪儿也不去。守着母亲，一天一天熬下去。", reply: "你想，人这一辈子，总得守着点什么。", next: "e_hold" },
            { text: "没有大夫，也没有药，眼睁睁看着亲人一个个走。", reply: "你把门窗一扇扇关好，像是替一家人，挡住外面的世界。", next: "e_all_dead" },
            { text: "混进守军里扛活换口粮——只要活着，总有出头的一天。", reply: "你活下来了，活到了城里重新有了炊烟的那一天。", next: "e_rebuild" }
          ]
        },
        c_final_flee: {
          background: "assets/citizen-c_final_flee.jpg",
          text: `你终于走到了下一座城下。

城门口正查验路引。你身后，是长长的、和你一样疲惫的人群。

你忽然发现：这一路上倒下去的人，都沿着你来时的方向。`,
          next: "c_final_flee_choice"
        },
        c_final_flee_choice: {
          background: "assets/citizen-c_final_flee_choice.jpg",
          text: `城门，就在眼前。`,
          choices: [
            { text: "混进门去。你没多想，只想给家人找个能落脚的地方。", reply: "门开了。你走了进去，身后是你来时的路。", next: "e_flee" },
            { text: "你停住了。你隐约觉得，自己身上带着的，不只是行李。", reply: "你在城外的土坡上坐下来，久久没有进城。", next: "e_guilt" },
            { text: "你离开人群，独自走上一条岔路，想找一处没人认得你的地方。", reply: "夜色很深，你走得很慢。", next: "e_lone" }
          ]
        },
        c_final_split: {
          background: "assets/citizen-c_final_split.jpg",
          text: `你走到远亲村口时，那里也竖起了隔离的木栅。他们隔着栅栏喊：从疫城来的，一律不准进。

你走投无路，只好在城外的破庙里栖身。

冬天来了。风从四面八方灌进来。`,
          next: "c_final_split_choice"
        },
        c_final_split_choice: {
          background: "assets/citizen-c_final_split_choice.jpg",
          text: `破庙里，只剩你一个活人。`,
          choices: [
            { text: "一个人在破庙里，熬过了这个冬天。", reply: "冷的时候，你就数着自己呼出的白气。", next: "e_lone" },
            { text: "你省吃俭用，攒下一点口粮，打算回城去接家人。", reply: "你数着日子，一步一步往回走。", next: "e_rebuild" },
            { text: "破庙里陆续住进别的流民。你没有拒绝他们，也没说自己从哪来。", reply: "后来，这间破庙里的人，一个接一个地发起热来。", next: "e_guilt" }
          ]
        }
      },
      endings: {
        e_hold: {
          title: "死守孤城结局",
          background: "assets/citizen-ending-e_hold.jpg",
          text: `你留在城里，与家人相守，在这场瘟疫里挣扎求生。

你能做的，只剩下听天由命。你和这座城一起熬着，也一起，等着那个谁也说不清的结局。

也许一家人都在；也许，只是也许。`
        },
        e_all_dead: {
          title: "阖门尽殁结局",
          background: "assets/citizen-ending-e_all_dead.jpg",
          text: `母亲也病倒了。没有大夫，也没有药。

你给母亲烧了最后一碗热水，又给妹妹的位子添了一双筷子——她们都没能等到开春。

你也没能走出这座城。阖门尽殁，只剩风从没关严的窗缝里，一阵一阵地过。`
        },
        e_rebuild: {
          title: "劫后余生结局",
          background: "assets/citizen-ending-e_rebuild.jpg",
          text: `你活过了这个灾年。

开春的时候，你回到那间屋子，推开积了灰的门，把窗子一扇扇打开。

城里的炊烟，后来又慢慢升了起来。你活了下来，也替那些没能活下来的人，把日子继续过了下去。`
        },
        e_flee: {
          title: "流民远逃结局",
          background: "assets/citizen-ending-e_flee.jpg",
          text: `你带着家人，侥幸逃了出去，活了下来。

可你脚下的路，也把瘟疫一步一步带到了下一个村镇。你逃得越远，身后倒下的哭声就越长。

你并不知道，逃亡的流民本身就是瘟疫的载体。你只想活，这本没有错——可这场大疫，正沿着你走过的每一寸路，往更远的地方去。`
        },
        e_guilt: {
          title: "带疫余生结局",
          background: "assets/citizen-ending-e_guilt.jpg",
          text: `你终于明白，自己身上带着的，是能要人命的东西。

你停下脚步，或是收留了别人——无论哪一种，你走过的地方，后来都病倒了一片人。

你活着，可从此每听见一声咳嗽，都会想起：那也许，是自己带去的。`
        },
        e_lone: {
          title: "骨肉离散结局",
          background: "assets/citizen-ending-e_lone.jpg",
          text: `家人一个接一个地染病死去。只有你，活过了这个灾年。

此后很多年，你听见有人在夜里咳嗽，都会惊醒。

你活下来了，却再没有家。`
        }
      }
    },

    {
      id: "officer",
      name: "守城武官",
      line: "武官线",
      cover: "assets/officer-cover.jpg",
      perspective: "一边要抵御城外的起义军，一边城内瘟疫横行，士兵成片倒下。我要维持城防，还要管控流民、掩埋尸体。",
      blindspot: "国库缺粮缺药，能调动的资源极少。封锁、隔离会带来民生苦难；放开，瘟疫与敌军会一同涌入。没有两全的方案。",
      start: "w_intro1",
      scenes: {
        w_intro1: {
          background: "assets/officer-w_intro1.jpg",
          text: `崇祯十七年，三月。你奉命守京城。

城外的起义军，是李自成的队伍，已经打到了居庸关外。城内的瘟疫，从去年冬天起就没停过，你手下的兵，一天比一天少。`,
          next: "w_intro2"
        },
        w_intro2: {
          background: "assets/officer-w_intro2.jpg",
          text: `你站在城头。

城下，流民的队伍一眼望不到头；城东的坡地上，起义军的旗子已经扎下营寨。

更糟的是粮仓：守城的兵，这两天已有三十余人咳血倒下，身上起了黑疙瘩。而库里的粮草，只够守军吃十天。`,
          next: "w_n1"
        },
        w_n1: {
          background: "assets/officer-w_n1.jpg",
          text: `你按着剑，站在城垛后面。风从城下刮上来，带着一股说不清的味道。`,
          choices: [
            { text: "封锁消息，强压军心，把每一段城墙的守兵都补满。", reply: "你下令只称「时疫小病」，把将领们一个个盯住。城墙上的火把，一夜没灭。", next: "w_hold1" },
            { text: "先出城收敛疫死者的尸骸，开一处粥棚，稳住城内老弱。", reply: "你调了半个时辰的兵去埋人。副将不解，你只说：城里的人，也是城的一部分。", next: "w_soft1" },
            { text: "悄悄把家眷和细软送出城，给自己留一条后路。", reply: "你在文书上盖了印，没让第二个人知道。夜里，你没睡好。", next: "w_retreat1" }
          ]
        },
        w_hold1: {
          background: "assets/officer-w_hold1.jpg",
          text: `夜里，城下的流民越聚越多，喊开门的声音一阵高过一阵。

南门跑了两个守兵，北门又抬下五个病人。你手下的副将是个老实人，他问你：开门，还是不开？`,
          next: "w_hold_choice"
        },
        w_hold_choice: {
          background: "assets/officer-w_hold_choice.jpg",
          text: `你握紧了剑柄。`,
          choices: [
            { text: "闭门不放，弓弩上墙，任何强闯者，格杀勿论。", reply: "你把脸别向城墙内侧。喊声在门外，天亮时才散。", next: "w_final_hold" },
            { text: "开一道小门，放老弱妇孺进城，青壮在城下另行安置。", reply: "门只开了一条缝。进城的老人里，有人朝城头深深作了个揖。", next: "w_final_soft" },
            { text: "放下这一段防务，带亲兵先去城外占个安全的地方。", reply: "你点了最信得过的十几个人。城头的火把，你没再看一眼。", next: "w_final_retreat" }
          ]
        },
        w_soft1: {
          background: "assets/officer-w_soft1.jpg",
          text: `粥棚一开，城里的人心，总算安定了一些。

你调了半个时辰的兵去埋尸，又把库里的一点陈米拿了出来。可北门又抬下五个病人，城下的流民也还在增多。

有将领私下说：将军，民是民，兵是兵。再这么下去，城不用打，自己就散了。`,
          next: "w_soft_choice"
        },
        w_soft_choice: {
          background: "assets/officer-w_soft_choice.jpg",
          text: `帐外，有人在拆粥棚的木头。`,
          choices: [
            { text: "顶住压力，继续埋尸、施药、放粮，哪怕得罪同僚。", reply: "你知道这不合兵法，可你更知道自己站在什么地方。", next: "w_final_soft" },
            { text: "安民终究误了军情，收起粥棚，改回强守。", reply: "粥棚拆了。有百姓远远看着你，什么也没说。", next: "w_final_hold" },
            { text: "索性护着百姓，从西门出城，能走多少算多少。", reply: "你带着一队人，护着一群百姓出了城。", next: "w_final_retreat" }
          ]
        },
        w_retreat1: {
          background: "assets/officer-w_retreat1.jpg",
          text: `你支开亲兵，带人往城外撤。城里的火光，在身后一跳一跳。

走到半路，又有溃兵和流民加入进来，队伍越来越乱，谁也拦不住。

你回头看，城头那面旗还在。`,
          next: "w_retreat_choice"
        },
        w_retreat_choice: {
          background: "assets/officer-w_retreat_choice.jpg",
          text: `你勒住了马。`,
          choices: [
            { text: "不再犹豫，整队往安全处撤，先把这一队人带出去。", reply: "你收拢队伍，往南去了。", next: "w_final_retreat" },
            { text: "心里终是不安，掉转马头，重新往城的方向去。", reply: "你把缰绳一勒，调了头。", next: "w_final_hold" },
            { text: "不撤了。开城放流民进来，先把民心安抚住。", reply: "你回到城门下，抬起了那根门闩。", next: "w_final_soft" }
          ]
        },
        w_final_hold: {
          background: "assets/officer-w_final_hold.jpg",
          text: `城根下的尸骸堆到齐腰，气味引得瘟疫更快地爬满全城。库里那点粮草，眼看连守军也撑不了几天。

起义军的撞木，已经架到了东门外。天，快亮了。`,
          next: "w_final_hold_choice"
        },
        w_final_hold_choice: {
          background: "assets/officer-w_final_hold_choice.jpg",
          text: `你还有最后一次下令的机会。`,
          choices: [
            { text: "全留给守军。民壮与百姓自去谋生——兵才是唯一的墙。", reply: "你签了调令。粮车从粥棚旁驶过，没人抬头。", next: "e_iron" },
            { text: "分出一半粮草设粥棚、雇人掩埋尸骸，先压住人心与疫气。", reply: "兵士骂你糊涂，可城里的骚动，确实小了下去。", next: "e_benevolent" },
            { text: "不分散了。整队残兵，死守缺口，能挡一刻是一刻。", reply: "你站在最前面。回头看时，身后还站得住的人，都在。", next: "e_defend_die" }
          ]
        },
        w_final_soft: {
          background: "assets/officer-w_final_soft.jpg",
          text: `援兵迟迟不来。东城已被起义军撞开了缺口，守兵伤亡过半，剩下的兵见势开始溃散。

城墙上的火把还亮着。你握着刀，站在最后一段没塌的城垛后面。`,
          next: "w_final_soft_choice"
        },
        w_final_soft_choice: {
          background: "assets/officer-w_final_soft_choice.jpg",
          text: `城门在你身后，也开，也关，只差你一句话。`,
          choices: [
            { text: "破城前夜，打开西门，把能走的百姓都放出去，自己留下守城。", reply: "西门开了一整夜。你数着出去的人，数着数着，眼圈就热了。", next: "e_martyr_open" },
            { text: "带残部向东突围，去搬救兵，留下一线生机。", reply: "你冲在最前面。身后，是渐渐远了、也渐渐小了的城。", next: "e_breakout" },
            { text: "带上还愿意跟你的百姓与兵，弃城往南走，不再回头。", reply: "你回头看了一眼城头那面旗，然后越走越快。", next: "e_abandon" }
          ]
        },
        w_final_retreat: {
          background: "assets/officer-w_final_retreat.jpg",
          text: `你带着这支混杂的队伍，走了整整一夜。

天亮时，眼前是一条岔路：往东，是没遭战火的邻县；往南，是起义军的来路，也是援军可能来的方向。`,
          next: "w_final_retreat_choice"
        },
        w_final_retreat_choice: {
          background: "assets/officer-w_final_retreat_choice.jpg",
          text: `队伍停下来，等你发话。`,
          choices: [
            { text: "往东走，彻底弃守，把这条命和人先保下来。", reply: "你选了人少的那条路。", next: "e_abandon" },
            { text: "往南，去寻援军，也寻一个能反攻的机会。", reply: "你带着愿意跟的人，迎向了战火的方向。", next: "e_breakout" },
            { text: "把队伍安顿好，自己带几名亲兵，回身去守那座城。", reply: "你把队伍交给副将，自己拨转了马头。", next: "e_defend_die" }
          ]
        }
      },
      endings: {
        e_iron: {
          title: "铁腕封城结局",
          background: "assets/officer-ending-e_iron.jpg",
          text: `你把仅有的粮草全给了守军，用最严的军法，封死了城门。

起义军被挡在城外，民乱也被压了下去。城，暂时保住了。

可瘟疫和怨恨，被你一起封在了城里。开城的，终究不是你。`
        },
        e_benevolent: {
          title: "柔性安民结局",
          background: "assets/officer-ending-e_benevolent.jpg",
          text: `在军务允许的范围内，你尽可能安抚百姓，优先安排掩埋尸骸、分发那点微薄的口粮。

城，终究还是破了。可那天夜里，西门的妇孺走了出去。

很多年后，还有人在灯下说起：那一夜，是有人替他们打开了那扇门。`
        },
        e_defend_die: {
          title: "死守城防结局",
          background: "assets/officer-ending-e_defend_die.jpg",
          text: `你尽力维持着秩序，掩埋尸体，管控城门，一天也没有离开过城头。

最终城破。你立在缺口前，以身殉职。

你守住了你该守的东西，只是没能守住这座城。`
        },
        e_martyr_open: {
          title: "开城放生结局",
          background: "assets/officer-ending-e_martyr_open.jpg",
          text: `破城前夜，你打开了西门，把能走的百姓一批批放了出去。

天亮时，你没有走。你回身守上城头，与这座城一同，等到了最后。

你没能救下城，却让一些人，活着走出了这场祸事。`
        },
        e_breakout: {
          title: "突围求援结局",
          background: "assets/officer-ending-e_breakout.jpg",
          text: `你带着残部，从东门突围，往援军的方向冲。

有人冲了出去，有人倒在半路。你带的这支人，后来有的真寻到了援军，有的，成了流民里的一支。

你没能守住城，但你让这支人活着——至于他们又把瘟疫带去了哪里，你再没有听过消息。`
        },
        e_abandon: {
          title: "无力弃守结局",
          background: "assets/officer-ending-e_abandon.jpg",
          text: `士兵成片地病死，防线彻底崩溃。

你放下刀，放弃了岗位，带着一队人往南逃了出去。

你活了下来，却再不敢回头，望那面还插在城头的旗。`
        }
      }
    }
  ]
};
