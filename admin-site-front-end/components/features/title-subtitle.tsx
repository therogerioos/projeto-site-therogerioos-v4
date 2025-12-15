

export function TitleSubtitle({title, subtitle}: {title: string, subtitle: string}) {

    return (
        <div className="mx-2 my-4 lg:mx-6 lg:my-6">
            <h1 className="text-xl font-bold">{title}</h1>
            <h3 className="text-base font-medium">{subtitle}</h3>
        </div>
    )
}