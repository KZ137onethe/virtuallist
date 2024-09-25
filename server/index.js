const { faker, zh_CN, en_US } = require("@faker-js/faker")
const express = require("express")
const app = express()
app.use(express.json())

function getFormatDate(date) {
	const d = new Date(date)
	const year = d.getFullYear();
	const month = (d.getMonth() + 1).toString().padStart(2, '0'); // 月份是从0开始的
	const day = d.getDate().toString().padStart(2, '0');
	const hours = d.getHours().toString().padStart(2, '0');
	const minutes = d.getMinutes().toString().padStart(2, '0');
	const seconds = d.getSeconds().toString().padStart(2, '0');
	return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
}
// 根据num，生成 num 条模拟的数据列表
function generatorList(num) {
	const result = []
	for(let i = 0; i < num; i++) {
		result.push({
			id: i,
			// 标题
			title: faker.lorem.sentence({ min: 5, max: 6 }),
			// 图片
			image: faker.image.avatar(),
			// 访问人数
			reads: faker.number.int({ min: 10, max: 10000 }),
			// 新闻来源
			from: faker.lorem.words({ min: 1, max: 1 }),
			// 发布时间
			publishDate: faker.date.between({ from: '2015-01-01', to: '2024-01-01' }).toLocaleDateString()
		})
	}
	return result
}

function generatorArticle(id) {
	return {
		id,
		// 标题
		title: faker.lorem.sentence({ min: 5, max: 6 }),
		// 访问人数
		reads: faker.number.int({ min: 10, max: 10000 }),
		// 评论数
		comments: faker.number.int({min: 3, max: 1000}),
		// 新闻来源
		from: faker.lorem.words({ min: 1, max: 1 }),
		// 具体发布时间
		publishDate: getFormatDate(faker.date.between({ from: '2015-01-01', to: '2024-01-01' })),
		// 文字内容
		content: faker.lorem.paragraphs({min: 10, max: 20}, '<br/>\n')
	}
}

app.get("/data", (req, res, next) => {
	const { num } = req.query
	res.json({
		code: 0,
		data: generatorList(num),
		msg: 'success'
	})
})

app.get("/article", (req, res, next) => {
	const { id } = req.query
	res.json({
		code: 0,
		data: generatorArticle(id),
		msg: 'success'
	})
})

app.listen(8080, () => {
	console.log('server service start success!')
})
