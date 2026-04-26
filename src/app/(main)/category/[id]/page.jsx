import LeftSidebar from '@/components/homepage/news/LeftSidebar';
import NewsCard from '@/components/homepage/news/NewsCard';
import RightSidebar from '@/components/homepage/news/RightSidebar';
import { getCategories, getNewsByCategoryId } from '@/lib/data';




const getNewsByCategoryPage = async ({ params }) => {

    const paramsRes = await params;
    // console.log('paramsRes', paramsRes);
    const id = paramsRes.id;

    const categories = await getCategories();
    // console.log('categories', categories.news_category);

    const news = await getNewsByCategoryId(id);
    // console.log('news', news);

    return (
        <div className="container mx-auto grid grid-cols-12 gap-4 my-15">

            <div className="col-span-3 ">
                <LeftSidebar categories={categories} activeId={id} />
            </div>

            <div className="col-span-6 ">
                <h2 className="text-lg font-bold my-3">Dragon News Home</h2>
                <div className="space-y-4">
                    {
                        news.length === 0 ? <h2 className="text-lg text-center text-red-700 font-bold my-3">No news found</h2>
                            : news.map((n) => {
                                return <NewsCard news={n} key={n._id} />
                            })
                    }
                </div>
            </div>

            <div className="col-span-3 font-bold text-xl">
                <RightSidebar />

            </div>

        </div>
    );
};

export default getNewsByCategoryPage;