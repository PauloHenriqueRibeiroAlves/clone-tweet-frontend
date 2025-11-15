import { TweetItem } from "@/components/tweet/tweet-item";
import { GeneralHeader } from "@/components/ui/general-header";
import { SearchInput } from "@/components/ui/searcch-input";
import { tweet } from "@/data/tweet";
import { redirect } from "next/navigation";

type Props = {
    searchParams: {
        q: string | undefined;
    }
}
export default function Page({ searchParams }: Props) {
    if(!searchParams.q) redirect('/');
    return(
        <div>
            <GeneralHeader backHref="/">
                <SearchInput defaulValue={searchParams.q}/>
            </GeneralHeader>
            <div className="boder-t-2 border-gray-900">
                <TweetItem tweet={tweet}/>
                <TweetItem tweet={tweet}/>
                <TweetItem tweet={tweet}/>
                <TweetItem tweet={tweet}/>
            </div>
        </div>
    );
}